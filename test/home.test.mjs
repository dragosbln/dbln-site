// Content contract of the home page: the numbered sections run in page
// order, the meta description is the hero's lede, the CV is a real PDF that
// links render as a file, and the links written inside rich text lead
// somewhere. Imports the TS modules directly — Node strips types natively.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import {
  collaborationBand,
  engagements,
  hero,
  nav,
  review,
  site,
  testimonials,
  work,
  writing,
} from "../src/content/site.ts";
import { hrefKind } from "../src/lib/hrefKind.ts";

const PUBLIC = fileURLToPath(new URL("../public", import.meta.url));
const POSTS_DIR = fileURLToPath(new URL("../src/content/posts", import.meta.url));

/** The ids of the home page's sections (each component sets its own). */
const HOME_SECTIONS = new Set(["engage", "work", "testimonials", "writing", "review", "contact"]);

/** hrefs of the [label](href) links in a rich-text string. */
const richLinks = (text) => [...text.matchAll(/\[[^\]]+\]\(([^)\s]+)\)/g)].map((m) => m[1]);

test("the numbered sections run 01 to 05 in page order", () => {
  assert.deepEqual(
    [engagements, work, testimonials, writing, review].map((section) => section.num),
    ["01", "02", "03", "04", "05"],
  );
});

test("the site description is the hero's lede in one piece", () => {
  const { note } = hero;
  assert.equal(site.description, `${hero.lede} ${note.before}${note.term}${note.after}`);
});

test("the CV is a PDF in public/ and renders as a file link", () => {
  assert.equal(hrefKind(site.cv), "file");
  const file = path.join(PUBLIC, site.cv);
  assert.ok(existsSync(file), `CV missing: public${site.cv}`);
  assert.equal(readFileSync(file).subarray(0, 5).toString("latin1"), "%PDF-");
});

test("the header leads to the pages, the review section and the CV, in that order", () => {
  assert.deepEqual(
    nav.links.map((link) => link.href),
    ["/work", "/blog", "/#review", site.cv],
  );
});

test("section links on the home page target sections it renders", () => {
  const hrefs = [
    ...nav.links.map((link) => link.href).filter((href) => href.startsWith("/#")),
    nav.cta.href,
    hero.actions.primary.href,
    hero.actions.secondary.href,
    ...engagements.items.flatMap((item) => richLinks(item.body)),
  ];
  for (const href of hrefs) {
    assert.ok(href.startsWith("/#"), `${href} is not a home section link`);
    assert.ok(HOME_SECTIONS.has(href.slice(2)), `no home section with id "${href.slice(2)}"`);
  }
});

test("the hero note's blog link filters by a tag that posts carry", () => {
  const [href] = richLinks(hero.note.text);
  assert.ok(href, "the note lost its blog link");
  const url = new URL(href, site.url);
  assert.equal(url.pathname, "/blog");
  const tag = url.searchParams.get("tag");
  const tags = new Set(
    readdirSync(POSTS_DIR)
      .filter((file) => file.endsWith(".md"))
      .flatMap((file) => matter(readFileSync(path.join(POSTS_DIR, file), "utf8")).data.tags ?? []),
  );
  assert.ok(tags.has(tag), `no post is tagged "${tag}": /blog would show every article`);
});

test("the booking band has an invitation and names its event", () => {
  assert.ok(collaborationBand.body.length > 0);
  assert.ok(collaborationBand.card.title.length > 0);
  assert.ok(collaborationBand.card.button.length > 0);
});
