import { createFromSource } from "fumadocs-core/search/server";
import { source } from "@/lib/source";

// Search endpoint for the Fumadocs search dialog (Ctrl/⌘+K), which queries
// /api/search by default.
export const { GET } = createFromSource(source);
