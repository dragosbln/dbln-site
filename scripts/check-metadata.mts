// Check what crawlers receive after Next merges the layout and page metadata.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import rehypeParse from "rehype-parse";
import { unified } from "unified";

const origin = "https://dbln.me";
const parser = unified().use(rehypeParse, { fragment: true });
const cardNames = new Map([
  ["/", "home"],
  ["/work", "work"],
  ["/blog", "writing"],
  ["/customer-operations-review", "customer-operations"],
  ["/privacy", "site"],
]);

function checkPage(file: string) {
  const route = file === "index.html" ? "/" : "/" + file.slice(0, -5).split(path.sep).join("/");
  const url = route === "/" ? origin : origin + route;
  const [head] = readFileSync(path.join("out", file), "utf8").split("</head>", 1);
  const fields = new Map<string, string[]>();
  const add = (key: string, value: string) => fields.set(key, [...(fields.get(key) ?? []), value]);
  for (const tag of parser.parse(head).children) {
    if (tag.type !== "element") continue;
    const { name, property, content, rel, href } = tag.properties;
    if (tag.tagName === "meta") add(String(property ?? name), String(content ?? ""));
    if (tag.tagName === "link" && rel?.toString() === "canonical") add("canonical", String(href ?? ""));
    if (tag.tagName === "title" && tag.children[0]?.type === "text") add("title", tag.children[0].value);
  }
  if (fields.get("robots")?.some((value) => /\bnoindex\b/i.test(value))) return;
  assert(!["/admin", "/404", "/_not-found", "/review"].includes(route), `${route} is indexable`);

  function field(key: string) {
    const values = fields.get(key);
    assert(values?.length === 1 && values[0].trim(), `${route} needs exactly one nonempty ${key}`);
    return values[0];
  }
  for (const key of ["title", "description", "og:type"]) field(key);
  assert.equal(field("canonical"), url, `${route} canonical`);
  assert.equal(field("og:url"), url, `${route} og:url`);
  assert.equal(field("twitter:card"), "summary_large_image", `${route} X card type`);
  for (const key of ["title", "description", "image", "image:alt"]) {
    assert.equal(field(`twitter:${key}`), field(`og:${key}`), `${route} X and Open Graph ${key} differ`);
  }
  assert.equal(field("twitter:creator"), "@dragosbln", `${route} X author`);
  assert.deepEqual([field("og:image:width"), field("og:image:height")], ["1200", "630"], route);
  checkImage(route, field("og:image"));
  if (route.startsWith("/blog/")) {
    const markdown = readFileSync(path.join("out", route + ".md"), "utf8");
    assert(markdown.includes(`canonical: "${url}"`), `${route} Markdown canonical`);
    assert(markdown.includes(`author: "${field("author")}"`), `${route} Markdown author`);
    assert(!/^(metaTitle|cardTitle|metaDescription):/m.test(markdown), `${route} Markdown carries search or share copy`);
  }
  return url;
}

function checkImage(route: string, image: string) {
  const asset = new URL(image);
  assert.equal(asset.origin, origin, `${route} card origin`);
  const card = cardNames.get(route);
  if (card) {
    // Let artwork revisions change the cache-busting suffix without changing this test.
    const unversioned = asset.pathname.replace(/-v\d+\.png$/, ".png");
    assert.equal(unversioned, `/images/social/${card}.png`, `${route} social card`);
  } else if (route.startsWith("/blog/")) {
    assert.equal(asset.pathname, `/blog/covers/${route.slice(6)}.png`, `${route} article cover`);
  }
  const png = readFileSync(path.join("out", asset.pathname));
  assert.equal(png.toString("hex", 0, 8), "89504e470d0a1a0a", `${image} must be a PNG`);
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630], image);
}

const pages = readdirSync("out", { recursive: true, encoding: "utf8" })
  .filter((file) => file.endsWith(".html"))
  .map(checkPage)
  .filter((url) => url !== undefined);
const sitemap = readFileSync("out/sitemap.xml", "utf8");
const urls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), (match) => match[1]);
assert.deepEqual(pages.sort(), urls.sort(), "Indexable HTML and sitemap URLs differ");
for (const route of cardNames.keys()) {
  assert(pages.includes(route === "/" ? origin : origin + route), `Missing public page ${route}`);
}

const llms = readFileSync("out/llms.txt", "utf8");
assert.doesNotMatch(llms, /\/review(?=[/?#)\s]|$)/, "Retired /review in llms.txt");
for (const url of pages) assert(llms.includes(`(${url})`), `Missing ${url} in llms.txt`);
const { hosting } = JSON.parse(readFileSync("firebase.json", "utf8"));
type Redirect = { source: string; destination: string; type: number };
const redirect = hosting.redirects?.find((rule: Redirect) => rule.source === "/review");
assert.equal(redirect?.type, 301, "Missing permanent redirect for /review");
assert.equal(redirect.destination, "/customer-operations-review");
console.log(`check-metadata: ${pages.length} pages, social cards, sitemap and /review redirect verified`);
