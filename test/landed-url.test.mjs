// Contract for the address-bar repair after a link click (LinkTargetGuard).
// Imports the TS module directly — Node strips types natively.
import assert from "node:assert/strict";
import { test } from "node:test";
import { urlToRestore } from "../src/lib/landedUrl.ts";

const at = (pathname, search = "", hash = "") => ({ pathname, search, hash });

test("a link to a clean page drops what the router brought back", () => {
  // the logo, after the site was first opened at /#review
  assert.equal(urlToRestore({ pathname: "/", rest: "" }, at("/", "", "#review")), "/");
  assert.equal(urlToRestore({ pathname: "/", rest: "" }, at("/", "?utm_source=x", "#review")), "/");
  assert.equal(
    urlToRestore({ pathname: "/blog/a-post", rest: "" }, at("/blog/a-post", "", "#a-heading")),
    "/blog/a-post",
  );
});

test("a link keeps its own query and hash, and only those", () => {
  assert.equal(
    urlToRestore({ pathname: "/", rest: "#review" }, at("/", "", "#contact#review")),
    "/#review",
  );
  assert.equal(
    urlToRestore({ pathname: "/blog", rest: "?tag=ai" }, at("/blog", "?tag=auth", "")),
    "/blog?tag=ai",
  );
});

test("nothing to do when the visitor landed on what the link asked for", () => {
  assert.equal(urlToRestore({ pathname: "/", rest: "" }, at("/")), null);
  assert.equal(urlToRestore({ pathname: "/", rest: "#review" }, at("/", "", "#review")), null);
  assert.equal(urlToRestore({ pathname: "/blog", rest: "?tag=ai" }, at("/blog", "?tag=ai")), null);
});

test("nothing to do without a click, or when another page was reached", () => {
  assert.equal(urlToRestore(null, at("/", "", "#review")), null);
  assert.equal(urlToRestore({ pathname: "/work", rest: "" }, at("/", "", "#review")), null);
});
