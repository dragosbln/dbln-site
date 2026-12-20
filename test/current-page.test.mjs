// Contract for the header's current-page state (NavLink). Imports the TS
// module directly — Node strips types natively.
import assert from "node:assert/strict";
import { test } from "node:test";
import { currentPage } from "../src/lib/currentPage.ts";

test("a page link is current on its own page", () => {
  assert.equal(currentPage("/work", "/work"), "page");
  assert.equal(currentPage("/blog", "/blog"), "page");
});

test("a page link is current on the pages under it", () => {
  assert.equal(currentPage("/blog", "/blog/testing-ai-tools"), "true");
});

test("a page link is not current elsewhere", () => {
  assert.equal(currentPage("/work", "/"), undefined);
  assert.equal(currentPage("/work", "/blog"), undefined);
  // A shared prefix is not a parent.
  assert.equal(currentPage("/work", "/workshop"), undefined);
  assert.equal(currentPage("/blog", "/blogroll/2026"), undefined);
});

test("sections, files, the home page and other sites are never current", () => {
  assert.equal(currentPage("/#review", "/"), undefined);
  assert.equal(currentPage("/review#contact", "/review"), undefined);
  assert.equal(currentPage("/dragos-bilaniuc-cv.pdf", "/dragos-bilaniuc-cv.pdf"), undefined);
  assert.equal(currentPage("/", "/"), undefined);
  assert.equal(currentPage("https://example.com/work", "/work"), undefined);
});
