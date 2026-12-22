// Copies src/content/posts/*.md into public/blog/ so every article ships a
// raw-markdown twin at /blog/<slug>.md (the llms.txt "append .md" contract).
// Runs via the predev/prebuild npm hooks; output is gitignored.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

// Node runs this script before Next starts and needs the .ts extension.
const { site }: typeof import("../src/content/site") = await import(
  new URL("../src/content/site.ts", import.meta.url).href
);

const src = path.join(process.cwd(), "src", "content", "posts");
const dest = path.join(process.cwd(), "public", "blog");

/** Frontmatter that only feeds the page's search and share tags. */
const HEAD_ONLY = /^(metaTitle|cardTitle|metaDescription):/;

/**
 * Full-line comments in the frontmatter block are internal notes (TODOs,
 * reminders) — the public twin must never ship them. Neither does it carry
 * the search and share copy, which would give a reader of the file two
 * titles and two summaries (each is one quoted line in the source). The
 * body is untouched.
 */
function publicMarkdown(markdown: string, file: string): string {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) throw new Error(`Missing frontmatter in ${file}`);
  const cleaned = match[1]
    .split(/\r?\n/)
    .filter((line) => !/^\s*#/.test(line) && !HEAD_ONLY.test(line))
    .join("\n");
  if (/^(author|canonical):/m.test(cleaned)) {
    throw new Error(`Author and canonical are generated. Remove them from ${file}.`);
  }
  const canonical = `${site.url}/blog/${path.basename(file, ".md")}`;
  const frontmatter = [
    "---",
    `author: ${JSON.stringify(site.name)}`,
    `canonical: ${JSON.stringify(canonical)}`,
    cleaned,
    "---",
  ];
  return frontmatter.join("\n") + markdown.slice(match[0].length);
}

mkdirSync(dest, { recursive: true });
const files = readdirSync(src).filter((f) => f.endsWith(".md"));

// prune twins of deleted/renamed posts so ghosts never ship
let pruned = 0;
for (const stale of readdirSync(dest).filter((f) => f.endsWith(".md"))) {
  if (!files.includes(stale)) {
    rmSync(path.join(dest, stale));
    pruned++;
  }
}

for (const file of files) {
  const markdown = readFileSync(path.join(src, file), "utf8");
  writeFileSync(path.join(dest, file), publicMarkdown(markdown, file));
}
console.log(
  `export-post-markdown: ${files.length} markdown twin(s) → public/blog/` +
    (pruned ? ` (pruned ${pruned} stale)` : ""),
);
