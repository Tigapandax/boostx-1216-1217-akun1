// thinking: Boost-X scaffold for the 16 Dec 2026 edition. The real entry is
// thinking: the user's own X posts (quote/reply links to pool posts), which
// thinking: are added to POSTS.json only after the user has actually posted
// thinking: them and the links are verified. Until then POSTS.json holds an
// thinking: empty list and this program simply mirrors it to /output so the
// thinking: repo shape, badges and About metadata can be prepared in advance
// thinking: without submitting any placeholder as if it were a real entry.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const data = JSON.parse(raw) as { posts: unknown[] };
if (!Array.isArray(data.posts)) throw new Error("POSTS.json must contain a posts array");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/posts.json", JSON.stringify(data, null, 2) + "\n", "utf8");
console.log(`posts: ${data.posts.length}`);
