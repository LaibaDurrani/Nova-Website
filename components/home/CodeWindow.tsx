// Server component — a C++ behavior from the "Your first game" tutorial, in an editor-style frame.

import Link from "next/link";

const CODE = `class PlayerController : public Nova::Behavior
{
public:
    void OnUpdate(float dt) override
    {
        auto* input = Nova::Services::Fetch<Nova::InputMap>();
        auto* body  = GetComponent<Nova::RigidBody2D>();

        // Walk left and right, keep falling speed
        Nova::Vector2 velocity = body->GetLinearVelocity();
        velocity.x = input->GetAxis("left", "right") * speed;
        body->SetLinearVelocity(velocity);

        if (input->IsButtonJustPressed("jump"))
            body->ApplyImpulse(Nova::Vector2(0.0f, -jumpImpulse));
    }

    // Shown and edited in the inspector
    void ReflectFields(Nova::Inspectables& fields) override
    {
        fields.Float("Speed", &speed, 1.0f);
    }

private:
    float speed = 250.0f;
    float jumpImpulse = 400.0f;
};`;

const KEYWORDS = new Set([
  "class", "public", "private", "void", "float", "auto", "override", "if", "const", "return",
]);

// Splits a line into comments, strings, numbers, identifiers and everything else.
const TOKEN = /(\/\/.*$)|("[^"]*")|(\b\d+(?:\.\d+)?f?\b)|([A-Za-z_]\w*)|([^A-Za-z_"\d/]+|\/)/g;

function toneFor(token: string, next: string): string {
  if (token.startsWith("//")) return "text-text-subtle italic";
  if (token.startsWith('"')) return "text-string";
  if (/^\d/.test(token)) return "text-amber";
  if (KEYWORDS.has(token)) return "text-violet";
  if (token === "Nova") return "text-text-muted";
  if (/^[A-Z]/.test(token)) return next.startsWith("(") ? "text-cyan" : "text-accent";
  if (/^[a-z_]\w*$/.test(token) && next.startsWith("(")) return "text-cyan";
  return "text-text-primary";
}

function Line({ text }: { text: string }) {
  const tokens = text.match(TOKEN) ?? [];
  return (
    <span className="block min-h-6">
      {tokens.map((t, i) => (
        <span key={i} className={toneFor(t, tokens[i + 1] ?? "")}>{t}</span>
      ))}
    </span>
  );
}

export function CodeWindow() {
  return (
    <figure className="overflow-hidden rounded-xl border border-border bg-surface-1 shadow-2xl shadow-black/30">
      <div className="flex items-center gap-2 border-b border-border bg-surface-2 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-text-dim" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-text-dim" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-text-dim" aria-hidden="true" />
        <span className="ml-3 font-mono text-xs text-text-subtle">scripts/PlayerController.hpp</span>
      </div>
      <pre className="overflow-x-auto px-5 py-4 font-mono text-[13px] leading-6">
        <code>
          {CODE.split("\n").map((line, i) => (
            <Line key={i} text={line} />
          ))}
        </code>
      </pre>
      <figcaption className="border-t border-border px-5 py-2.5 text-xs text-text-subtle">
        Shortened from the <Link href="/docs/getting-started/your-first-game" className="text-accent hover:text-accent-bright">Your first game</Link> tutorial.
      </figcaption>
    </figure>
  );
}
