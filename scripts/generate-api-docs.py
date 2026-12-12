"""
Generate the Engine API pages of the docs from Doxygen XML.

    python scripts/generate-api-docs.py <path-to-engine>/docs-out/xml

Reads the XML that `doxygen Doxyfile` writes in the engine repository and rewrites
content/docs/api/ completely:

    api/
      index.mdx                     overview of every module
      <module>/
        classes/<type>.mdx
        structs/<type>.mdx
        enums/<type>.mdx
        interfaces/<type>.mdx
        types.mdx                   typedefs, constants and macros

Do not edit the generated files by hand: change the engine headers and run this again.
Standard library only (Python 3.9+).
"""

import json
import re
import shutil
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "content" / "docs" / "api"
URL = "/docs/api"

# Order of modules in the sidebar
MODULES = ["Core", "Platform", "Graphics", "Physics", "World", "Runtime"]
KINDS = [
    ("classes", "Classes"),
    ("structs", "Structs"),
    ("enums", "Enums"),
    ("interfaces", "Interfaces"),
]
SKIP_DEFINES = {"NOMINMAX"}
NAMESPACE = "Nova::"

PUBLIC_SECTIONS = {
    "public-func", "public-static-func", "public-attrib", "public-static-attrib", "public-type",
}
PROTECTED_SECTIONS = {"protected-func", "protected-static-func", "protected-attrib", "protected-type"}


# ---------------------------------------------------------------- helpers

def load(path: Path):
    """Parse a Doxygen XML file. Headers saved in a Windows code page can produce bytes that
    are not valid UTF-8, so decode leniently instead of failing."""
    raw = path.read_bytes()
    try:
        text = raw.decode("utf-8")
    except UnicodeDecodeError:
        text = raw.decode("cp1252", errors="replace")
    text = re.sub(r"<\?xml[^>]*\?>", "", text, count=1)
    return ET.fromstring(text)


def slug(text: str) -> str:
    return re.sub(r"[^a-z0-9_-]", "", text.lower().replace(" ", "-"))


def mdx_escape(text: str) -> str:
    """Escape characters MDX would read as JSX or expressions."""
    return (
        text.replace("\\", "\\\\")
        .replace("{", "\\{")
        .replace("}", "\\}")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
    )


def cell(text: str) -> str:
    """Make text safe inside a Markdown table cell."""
    return text.replace("|", "\\|").replace("\n", " ").strip()


def code(text: str) -> str:
    text = text.strip()
    if not text:
        return ""
    return f"`{text}`" if "`" not in text else f"`` {text} ``"


def flat(elem) -> str:
    """All text inside an element (types, signatures), tidied."""
    if elem is None:
        return ""
    text = "".join(elem.itertext())
    text = re.sub(r"\s+", " ", text)
    text = re.sub(r"<\s+", "<", text)
    text = re.sub(r"\s+>", ">", text)
    text = re.sub(r"\s+([,)])", r"\1", text)
    text = re.sub(r"\(\s+", "(", text)
    text = re.sub(r"\s*([*&])\s*(?=\w|$)", r"\1 ", text)  # "T *x" -> "T* x"
    text = re.sub(r"\s+([*&])", r"\1", text)
    return text.strip()


def short(name: str) -> str:
    return name[len(NAMESPACE):] if name.startswith(NAMESPACE) else name


def module_of(path: str):
    first = path.replace("\\", "/").split("/")[0]
    return first if first in MODULES else None


def include_of(path: str) -> str:
    path = path.replace("\\", "/")
    return path.split("/include/", 1)[1] if "/include/" in path else path


# ---------------------------------------------------------------- descriptions

class Docs:
    """Turns Doxygen description XML into Markdown, resolving links to generated pages."""

    def __init__(self, links):
        self.links = links  # refid -> url
        self.current = None  # url of the page being rendered

    def inline(self, elem) -> str:
        out = [mdx_escape(elem.text or "")]
        for child in elem:
            tag = child.tag
            if tag == "ref":
                label = "".join(child.itertext())
                url = self.links.get(child.get("refid"))
                if url and url == self.current:
                    out.append(mdx_escape(label))  # no link from a page to itself
                else:
                    out.append(f"[{code(label)}]({url})" if url else code(label))
            elif tag == "computeroutput":
                out.append(code("".join(child.itertext())))
            elif tag == "bold":
                out.append(f"**{self.inline(child).strip()}**")
            elif tag == "emphasis":
                out.append(f"*{self.inline(child).strip()}*")
            elif tag == "ulink":
                out.append(f"[{self.inline(child).strip()}]({child.get('url')})")
            elif tag == "linebreak":
                out.append("\n")
            elif tag in ("parameterlist", "simplesect", "programlisting", "itemizedlist",
                         "orderedlist"):
                pass  # handled by block()
            else:
                out.append(self.inline(child))
            out.append(mdx_escape(child.tail or ""))
        return "".join(out)

    def block(self, desc) -> str:
        """Paragraphs, lists, code and notes. Parameters and return values are left out."""
        if desc is None:
            return ""
        parts = []
        for para in desc.findall("para"):
            text = self.inline(para).strip()
            if text:
                parts.append(re.sub(r"[ \t]+", " ", text))
            for child in para:
                if child.tag in ("itemizedlist", "orderedlist"):
                    items = []
                    for i, li in enumerate(child.findall("listitem"), 1):
                        bullet = f"{i}." if child.tag == "orderedlist" else "-"
                        body = " ".join(self.inline(p).strip() for p in li.findall("para"))
                        items.append(f"{bullet} {body}")
                    parts.append("\n".join(items))
                elif child.tag == "programlisting":
                    lines = ["".join(cl.itertext()) for cl in child.findall("codeline")]
                    parts.append("```cpp\n" + "\n".join(lines) + "\n```")
                elif child.tag == "simplesect" and child.get("kind") in ("note", "warning", "attention"):
                    kind = "warn" if child.get("kind") != "note" else "info"
                    body = " ".join(self.inline(p).strip() for p in child.findall("para"))
                    parts.append(f'<Callout type="{kind}">\n{body}\n</Callout>')
        return "\n\n".join(parts)

    def params(self, desc, kind="param"):
        result = []
        if desc is None:
            return result
        for plist in desc.iter("parameterlist"):
            if plist.get("kind") != kind:
                continue
            for item in plist.findall("parameteritem"):
                names = [flat(n) for n in item.iter("parametername")]
                text = " ".join(
                    self.inline(p).strip() for p in item.find("parameterdescription").findall("para")
                )
                result.append((", ".join(names), text))
        return result

    def returns(self, desc) -> str:
        if desc is None:
            return ""
        for sect in desc.iter("simplesect"):
            if sect.get("kind") == "return":
                return " ".join(self.inline(p).strip() for p in sect.findall("para"))
        return ""

    def brief(self, elem) -> str:
        text = self.block(elem.find("briefdescription")) if elem is not None else ""
        return text.split("\n\n")[0] if text else ""

    def plain_brief(self, elem) -> str:
        """Brief description as plain text, for frontmatter."""
        b = elem.find("briefdescription")
        text = re.sub(r"\s+", " ", "".join(b.itertext())).strip() if b is not None else ""
        return text


# ---------------------------------------------------------------- model

class Compound:
    def __init__(self, root, xml_dir):
        self.root = root
        self.id = root.get("id")
        self.name = short(root.findtext("compoundname"))
        self.kind = root.get("kind")  # class / struct
        loc = root.find("location")
        self.file = loc.get("file") if loc is not None else ""
        self.module = module_of(self.file)
        inc = root.find("includes")
        self.include = inc.text if inc is not None else include_of(self.file)
        self.category = self.classify()
        self.url = f"{URL}/{slug(self.module or '')}/{self.category}/{slug(self.name)}"

    def sections(self, kinds):
        for sect in self.root.findall("sectiondef"):
            if sect.get("kind") in kinds:
                yield sect

    def members(self, kinds, member_kind=None):
        for sect in self.sections(kinds):
            for m in sect.findall("memberdef"):
                if member_kind is None or m.get("kind") == member_kind:
                    yield m

    def classify(self) -> str:
        if re.match(r"I[A-Z]", self.name):
            return "interfaces"
        funcs = [m for m in self.members(PUBLIC_SECTIONS, "function")
                 if m.findtext("name") not in (self.name, "~" + self.name)]
        attrs = list(self.members(PUBLIC_SECTIONS, "variable"))
        protected = list(self.members(PROTECTED_SECTIONS, "function"))
        if (funcs and not attrs and not protected
                and all(m.get("virt") != "non-virtual" for m in funcs)
                and any(m.get("virt") == "pure-virtual" for m in funcs)):
            return "interfaces"
        return "structs" if self.kind == "struct" else "classes"


# ---------------------------------------------------------------- rendering

def signature(m, owner_name=None, with_template=True) -> str:
    """Full C++ declaration of a function, for a code block."""
    prefix = []
    tpl = m.find("templateparamlist")
    lines = []
    if with_template and tpl is not None:
        params = ", ".join(flat(p.find("type")) + (" " + p.findtext("declname") if p.findtext("declname") else "")
                           for p in tpl.findall("param"))
        lines.append(f"template <{params}>")
    if m.get("static") == "yes":
        prefix.append("static")
    if m.get("virt") in ("virtual", "pure-virtual") and "override" not in (m.findtext("argsstring") or ""):
        prefix.append("virtual")
    if m.get("explicit") == "yes":
        prefix.append("explicit")
    rtype = flat(m.find("type"))
    if rtype:
        prefix.append(rtype)
    args = flat(m.find("argsstring")) if m.find("argsstring") is not None else ""
    args = re.sub(r"\s+", " ", m.findtext("argsstring") or "").strip()
    lines.append(" ".join(prefix + [m.findtext("name") + args]))
    return "\n".join(lines)


def member_table_row(m, anchor) -> str:
    rtype = flat(m.find("type"))
    args = re.sub(r"\s+", " ", m.findtext("argsstring") or "").strip()
    tags = []
    if m.get("static") == "yes":
        tags.append("static")
    if m.get("virt") == "pure-virtual":
        tags.append("pure virtual")
    elif m.get("virt") == "virtual":
        tags.append("virtual")
    if m.find("templateparamlist") is not None:
        tags.append("template")
    name = f"[{code(m.findtext('name'))}](#{anchor})"
    sig = f"{name}{code(args) if args else ''}"
    tag_txt = " ".join(f"*{t}*" for t in tags)
    return f"| {cell(code(rtype)) or ' '} | {cell(sig)} {tag_txt} |"


def frontmatter(title, description):
    desc = description or f"{title} in the Nova API."
    return f"---\ntitle: {json.dumps(title)}\ndescription: {json.dumps(desc)}\n---\n"


def render_enum(m, docs, level="##") -> str:
    out = []
    rows = []
    for v in m.findall("enumvalue"):
        init = (v.findtext("initializer") or "").lstrip("= ").strip()
        rows.append(f"| {code(v.findtext('name'))} | {code(init) if init else ' '} | "
                    f"{cell(docs.brief(v))} |")
    if rows:
        out.append("| Value | Number | Description |\n|---|---|---|\n" + "\n".join(rows))
    return "\n\n".join(out)


def self_explanatory(m, owner: str, owner_kind: str) -> bool:
    """True for members whose signature says everything, so an undocumented one gets no
    "No description yet" note: operators, destructors, copy/move and default constructors,
    and constructors of plain structs (their parameters mirror the struct's fields)."""
    name = m.findtext("name") or ""
    if name.startswith("operator") or name.startswith("~"):
        return True
    if name != owner:
        return False
    if owner_kind == "struct":
        return True
    params = m.findall("param")
    if all(p.find("defval") is not None for p in params):
        return True  # default constructor, or every argument has a default
    if len(params) == 1:
        ptype = flat(params[0].find("type"))
        return short(owner) in ptype and "&" in ptype  # copy or move constructor
    return False


def render_compound(c, docs) -> str:
    docs.current = c.url
    root = c.root
    out = [frontmatter(c.name, docs.plain_brief(root))]

    meta = [f"**Module:** {c.module}", f"**Header:** {code('#include <' + c.include + '>')}"]
    bases = [b for b in root.findall("basecompoundref") if b.get("prot") == "public"]
    if bases:
        links = [f"[{code(short(b.text))}]({docs.links[b.get('refid')]})" if b.get("refid") in docs.links
                 else code(short(b.text)) for b in bases]
        meta.append("**Inherits:** " + ", ".join(links))
    derived = root.findall("derivedcompoundref")
    if derived:
        links = [f"[{code(short(d.text))}]({docs.links[d.get('refid')]})" if d.get("refid") in docs.links
                 else code(short(d.text)) for d in derived]
        meta.append("**Inherited by:** " + ", ".join(links))
    out.append("  \n".join(meta))

    # The brief description is already the page subtitle (frontmatter), so only add the details
    detail = docs.block(root.find("detaileddescription"))
    if detail:
        out.append(detail)

    used = {}

    def anchor_for(name):
        base = slug(name) or "member"
        n = used.get(base, 0)
        used[base] = n + 1
        return base if n == 0 else f"{base}-{n}"

    # Reserve anchors of the fixed headings so member anchors match the page's real ids
    for h in ("Constructors", "Properties", "Methods", "Protected properties", "Protected methods",
              "Types", "Enumerations", "Constructor descriptions", "Method descriptions",
              "Property descriptions"):
        anchor_for(h)

    def funcs(sections):
        ctors, methods = [], []
        for m in c.members(sections, "function"):
            n = m.findtext("name")
            (ctors if n in (c.name, "~" + c.name) else methods).append(m)
        return ctors, methods

    pub_ctors, pub_methods = funcs(PUBLIC_SECTIONS)
    prot_ctors, prot_methods = funcs(PROTECTED_SECTIONS)
    pub_attrs = list(c.members(PUBLIC_SECTIONS, "variable"))
    prot_attrs = list(c.members(PROTECTED_SECTIONS, "variable"))
    enums = list(c.members(PUBLIC_SECTIONS, "enum"))
    typedefs = list(c.members(PUBLIC_SECTIONS, "typedef"))

    # Assign anchors in the order headings appear in the descriptions below
    described = pub_ctors + prot_ctors + pub_methods + prot_methods
    anchors = {}
    for m in enums:
        anchors[m.get("id")] = anchor_for(m.findtext("name"))
    for m in described:
        anchors[m.get("id")] = anchor_for(m.findtext("name"))

    def attr_table(attrs):
        rows = []
        for m in attrs:
            init = (m.findtext("initializer") or "").lstrip("=").strip()
            rows.append(f"| {cell(code(flat(m.find('type'))))} | {code(m.findtext('name'))} | "
                        f"{cell(code(init)) if init else ' '} | {cell(docs.brief(m))} |")
        return "| Type | Name | Default | Description |\n|---|---|---|---|\n" + "\n".join(rows)

    def method_table(ms):
        return "| Returns | Method |\n|---|---|\n" + "\n".join(
            member_table_row(m, anchors[m.get("id")]) for m in ms)

    if pub_ctors:
        rows = [member_table_row(m, anchors[m.get("id")]).split("|", 2)[2].rstrip(" |")
                for m in pub_ctors]
        out.append("## Constructors\n\n| Constructor |\n|---|\n" + "\n".join(f"|{r} |" for r in rows))
    if pub_attrs:
        out.append("## Properties\n\n" + attr_table(pub_attrs))
    if pub_methods:
        out.append("## Methods\n\n" + method_table(pub_methods))
    if prot_attrs:
        out.append("## Protected properties\n\n" + attr_table(prot_attrs))
    if prot_methods:
        out.append("## Protected methods\n\nAvailable to classes that derive from this one.\n\n"
                   + method_table(prot_methods))
    if typedefs:
        rows = [f"| {code(m.findtext('name'))} | {cell(code(flat(m.find('type'))))} | {cell(docs.brief(m))} |"
                for m in typedefs]
        out.append("## Types\n\n| Name | Type | Description |\n|---|---|---|\n" + "\n".join(rows))
    if enums:
        parts = ["## Enumerations"]
        for m in enums:
            parts.append(f"### {code(m.findtext('name'))}")
            b = docs.block(m.find("briefdescription"))
            if b:
                parts.append(b)
            parts.append(render_enum(m, docs))
        out.append("\n\n".join(parts))

    def describe(ms, heading):
        if not ms:
            return
        parts = [f"## {heading}"]
        for m in ms:
            parts.append(f"### {code(m.findtext('name'))}")
            parts.append("```cpp\n" + signature(m) + "\n```")
            text = "\n\n".join(p for p in (docs.block(m.find("briefdescription")),
                                           docs.block(m.find("detaileddescription"))) if p)
            if text:
                parts.append(text)
            elif not self_explanatory(m, c.name, c.kind):
                parts.append("*No description yet.*")
            d = m.find("detaileddescription")
            tparams = docs.params(d, "templateparam")
            params = docs.params(d, "param")
            if tparams:
                parts.append("**Template parameters**\n\n" + "\n".join(f"- {code(n)}: {t}" for n, t in tparams))
            if params:
                parts.append("**Parameters**\n\n" + "\n".join(f"- {code(n)}: {t}" for n, t in params))
            ret = docs.returns(d)
            if ret:
                parts.append(f"**Returns:** {ret}")
        out.append("\n\n".join(parts))

    describe(pub_ctors + prot_ctors, "Constructor descriptions")
    describe(pub_methods + prot_methods, "Method descriptions")

    if not (pub_ctors or pub_attrs or pub_methods or prot_methods or enums):
        out.append("This type has no public members.")

    return "\n\n".join(out) + "\n"


def render_namespace_enum(m, module, docs) -> str:
    name = m.findtext("name")
    docs.current = docs.links.get(m.get("id"))
    out = [frontmatter(name, docs.plain_brief(m) or f"The {name} enumeration.")]
    out.append(f"**Module:** {module}  \n**Header:** "
               f"{code('#include <' + include_of(m.find('location').get('file')) + '>')}")
    text = docs.block(m.find("detaileddescription"))
    if text:
        out.append(text)
    strong = "enum class" if m.get("strong") == "yes" else "enum"
    out.append(f"```cpp\n{strong} Nova::{name}\n```")
    out.append("## Values\n\n" + render_enum(m, docs))
    return "\n\n".join(out) + "\n"


def render_types_page(module, typedefs, variables, defines, functions, docs) -> str:
    out = [frontmatter("Types and constants", f"Type aliases, constants and macros in the {module} module.")]
    if typedefs:
        rows = [f"| {code(m.findtext('name'))} | {cell(code(flat(m.find('type'))))} | "
                f"{code(include_of(m.find('location').get('file')))} | {cell(docs.brief(m))} |" for m in typedefs]
        out.append("## Type aliases\n\n| Name | Type | Header | Description |\n|---|---|---|---|\n" + "\n".join(rows))
    if variables:
        rows = []
        for m in variables:
            init = (m.findtext("initializer") or "").lstrip("=").strip()
            rows.append(f"| {code(m.findtext('name'))} | {cell(code(flat(m.find('type'))))} | "
                        f"{cell(code(init)) if init else ' '} | {code(include_of(m.find('location').get('file')))} | "
                        f"{cell(docs.brief(m))} |")
        out.append("## Constants\n\n| Name | Type | Value | Header | Description |\n|---|---|---|---|---|\n"
                   + "\n".join(rows))
    if functions:
        parts = ["## Functions"]
        for m in functions:
            parts.append(f"### {code(m.findtext('name'))}")
            parts.append("```cpp\n" + signature(m) + "\n```")
            b = docs.block(m.find("briefdescription"))
            if b:
                parts.append(b)
        out.append("\n\n".join(parts))
    if defines:
        parts = ["## Macros"]
        for m in defines:
            params = [p.findtext("defname") for p in m.findall("param")]
            sig = m.findtext("name") + (f"({', '.join(params)})" if m.findall("param") else "")
            parts.append(f"### {code(m.findtext('name'))}")
            parts.append(f"```cpp\n#define {sig}\n```")
            parts.append(f"Defined in {code(include_of(m.find('location').get('file')))}.")
            b = docs.block(m.find("briefdescription"))
            if b:
                parts.append(b)
        out.append("\n\n".join(parts))
    return "\n\n".join(out) + "\n"


# ---------------------------------------------------------------- main

def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    xml_dir = Path(sys.argv[1])
    index = load(xml_dir / "index.xml")

    compounds = []
    for entry in index.findall("compound"):
        if entry.get("kind") not in ("class", "struct"):
            continue
        root = load(xml_dir / f"{entry.get('refid')}.xml").find("compounddef")
        if not root.findtext("compoundname").startswith(NAMESPACE):
            continue  # only the public Nova namespace
        if root.get("prot") not in (None, "public"):
            continue
        c = Compound(root, xml_dir)
        if c.module:
            compounds.append(c)

    # Namespace-level members: enums, typedefs, constants, free functions
    ns_members = []
    for entry in index.findall("compound"):
        if entry.get("kind") == "namespace" and entry.findtext("name") == "Nova":
            ns = load(xml_dir / f"{entry.get('refid')}.xml").find("compounddef")
            ns_members = list(ns.iter("memberdef"))
    defines = []
    for entry in index.findall("compound"):
        if entry.get("kind") == "file":
            f = load(xml_dir / f"{entry.get('refid')}.xml").find("compounddef")
            for m in f.iter("memberdef"):
                if m.get("kind") == "define" and m.findtext("name") not in SKIP_DEFINES:
                    defines.append(m)

    # Links: compounds and namespace enums get pages; class members get anchors
    links = {c.id: c.url for c in compounds}
    enum_pages = []
    for m in ns_members:
        if m.get("kind") == "enum":
            module = module_of(m.find("location").get("file"))
            if module:
                url = f"{URL}/{slug(module)}/enums/{slug(m.findtext('name'))}"
                links[m.get("id")] = url
                enum_pages.append((module, m, url))
    for m in ns_members:
        if m.get("kind") in ("typedef", "variable", "function"):
            module = module_of(m.find("location").get("file"))
            if module:
                links[m.get("id")] = f"{URL}/{slug(module)}/types"

    docs = Docs(links)

    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir(parents=True)

    module_pages = {}
    for module in MODULES:
        groups = {key: [] for key, _ in KINDS}
        for c in compounds:
            if c.module == module:
                groups[c.category].append((c.name, c))
        for mod, m, url in enum_pages:
            if mod == module:
                groups["enums"].append((m.findtext("name"), m))

        mdir = OUT / slug(module)
        kinds_present = []
        for key, title in KINDS:
            items = sorted(groups[key], key=lambda x: x[0].lower())
            if not items:
                continue
            kinds_present.append(key)
            kdir = mdir / key
            kdir.mkdir(parents=True)
            for name, obj in items:
                text = (render_compound(obj, docs) if isinstance(obj, Compound)
                        else render_namespace_enum(obj, module, docs))
                (kdir / f"{slug(name)}.mdx").write_text(text, encoding="utf-8")
            (kdir / "meta.json").write_text(json.dumps(
                {"title": title, "pages": [slug(n) for n, _ in items]}, indent=2) + "\n", encoding="utf-8")

        loc = lambda m: module_of(m.find("location").get("file"))
        typedefs = [m for m in ns_members if m.get("kind") == "typedef" and loc(m) == module]
        variables = [m for m in ns_members if m.get("kind") == "variable" and loc(m) == module]
        functions = [m for m in ns_members if m.get("kind") == "function" and loc(m) == module]
        mdefines = [m for m in defines if loc(m) == module]
        pages = list(kinds_present)
        if typedefs or variables or functions or mdefines:
            mdir.mkdir(parents=True, exist_ok=True)
            (mdir / "types.mdx").write_text(
                render_types_page(module, typedefs, variables, mdefines, functions, docs), encoding="utf-8")
            pages.append("types")
        if pages:
            (mdir / "meta.json").write_text(json.dumps({"title": module, "pages": pages}, indent=2) + "\n",
                                            encoding="utf-8")
            module_pages[module] = (groups, pages)

    # Overview page
    lines = [frontmatter("Engine API", "Every public class, struct, enum and interface in Nova, by module."),
             "This reference is generated from the public headers of each engine module, so it matches "
             "the code it was built from. The Editor is not part of the public API.",
             "Everything is in the `Nova` namespace. Include headers by module, for example "
             "`#include <Core/ECS/ECS.h>`.",
             '<Callout title="The API is still changing">\nNova is in active development, so names and '
             "signatures can change between versions.\n</Callout>"]
    for module in MODULES:
        if module not in module_pages:
            continue
        groups, pages = module_pages[module]
        lines.append(f"## {module}")
        for key, title in KINDS:
            items = sorted(groups[key], key=lambda x: x[0].lower())
            if items:
                links_txt = ", ".join(f"[{code(n)}]({URL}/{slug(module)}/{key}/{slug(n)})" for n, _ in items)
                lines.append(f"**{title}:** {links_txt}")
        if "types" in pages:
            lines.append(f"**Other:** [Types and constants]({URL}/{slug(module)}/types)")
    (OUT / "index.mdx").write_text("\n\n".join(lines) + "\n", encoding="utf-8")
    (OUT / "meta.json").write_text(json.dumps(
        {"title": "Nova", "defaultOpen": True, "pages": [slug(m) for m in MODULES if m in module_pages]},
        indent=2) + "\n", encoding="utf-8")

    total = sum(1 for _ in OUT.rglob("*.mdx"))
    print(f"Wrote {total} pages to {OUT}")


if __name__ == "__main__":
    main()
