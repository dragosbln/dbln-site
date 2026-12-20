// Content contract of the home page: the numbered sections run in page
// order and the links written inside rich text lead somewhere. Imports the
// TS modules directly — Node strips types natively.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  collaborationBand,
  engagements,
  review,
  testimonials,
  work,
  writing,
} from "../src/content/site.ts";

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

test("section links on the home page target sections it renders", () => {
  const hrefs = [
    ...engagements.items.flatMap((item) => richLinks(item.body)),
  ];
  for (const href of hrefs) {
    assert.ok(href.startsWith("/#"), `${href} is not a home section link`);
    assert.ok(HOME_SECTIONS.has(href.slice(2)), `no home section with id "${href.slice(2)}"`);
  }
});

test("the booking band has an invitation and names its event", () => {
  assert.ok(collaborationBand.body.length > 0);
  assert.ok(collaborationBand.card.title.length > 0);
  assert.ok(collaborationBand.card.button.length > 0);
});
