// Check the source assets before building. The postbuild check verifies the
// actual Open Graph and X tags in each exported page.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { cards } from "../src/content/social.ts";

const PUBLIC = fileURLToPath(new URL("../public/", import.meta.url));

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

/** Width and height from the PNG header (IHDR follows the 8-byte signature). */
function pngSize(buffer) {
  assert.ok(buffer.subarray(0, 8).equals(PNG_SIGNATURE), "not a PNG");
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}

for (const [name, card] of Object.entries(cards)) {
  test(`${name} is a 1200×630 PNG with an image description`, () => {
    const file = path.join(PUBLIC, card.url);
    assert.ok(existsSync(file), `card missing: public${card.url}`);
    assert.deepEqual(pngSize(readFileSync(file)), { width: 1200, height: 630 });
    assert.ok(card.alt.length > 0, "card has no alt text");
  });
}

test("each page has its own social image", () => {
  const images = Object.values(cards).map((card) => card.url);
  assert.equal(new Set(images).size, images.length);
});
