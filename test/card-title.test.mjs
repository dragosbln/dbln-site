// Which title an article's share card shows (src/lib/cardTitle.ts): the
// headline as written whenever it fits the card, so a short headline is
// never swapped for the search title. Imports the TS module directly — Node
// strips types natively.
import assert from "node:assert/strict";
import { test } from "node:test";
import { articleCardTitle, CARD_TITLE_LIMIT } from "../src/lib/cardTitle.ts";

const long = "x".repeat(CARD_TITLE_LIMIT + 1);

test("a headline that fits the card stays on it", () => {
  const title = "Putting the trace before the loop";
  assert.equal(articleCardTitle({ title, metaTitle: "A plainer search title" }), title);
  assert.equal(articleCardTitle({ title: "x".repeat(CARD_TITLE_LIMIT) }), "x".repeat(CARD_TITLE_LIMIT));
});

test("a headline too long for the card gives way to the search title", () => {
  assert.equal(articleCardTitle({ title: long, metaTitle: "A plainer search title" }), "A plainer search title");
  assert.equal(articleCardTitle({ title: long }), long);
});

test("a card title in the frontmatter wins over both", () => {
  assert.equal(
    articleCardTitle({ title: "Short", metaTitle: "Search", cardTitle: "Written for the card" }),
    "Written for the card",
  );
});
