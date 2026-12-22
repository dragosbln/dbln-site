// Content contract of the portfolio (/work): every entry is addressable and
// complete, and the home page's count of them is true. Imports the TS
// modules directly — Node strips types natively.
import assert from "node:assert/strict";
import { test } from "node:test";
import { work } from "../src/content/site.ts";
import { caseStudies } from "../src/content/work.ts";

const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

test("entry ids are unique and url-safe", () => {
  const ids = caseStudies.map((entry) => entry.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.match(id, /^[a-z0-9-]+$/);
});

test("every entry has its spine: intro, highlights, the toughest challenge", () => {
  for (const entry of caseStudies) {
    assert.ok(entry.intro.trim(), `${entry.id}: no intro`);
    assert.ok(entry.highlights.length >= 3, `${entry.id}: fewer than three highlights`);
    assert.equal(new Set(entry.highlights).size, entry.highlights.length, `${entry.id}: a highlight repeats`);
    assert.ok(entry.challenge.trim(), `${entry.id}: no challenge`);
    assert.ok(entry.stack.length > 0, `${entry.id}: no stack`);
  }
});

test("the home page counts the entries it links to", () => {
  const word = NUMBER_WORDS[caseStudies.length];
  assert.ok(
    work.cta.label.includes(word),
    `"${work.cta.label}" should say "${word}": /work has ${caseStudies.length} entries`,
  );
});
