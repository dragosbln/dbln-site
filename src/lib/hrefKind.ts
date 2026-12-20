/**
 * How a content href renders (`ContentLink`). `mailto:` and `tel:` hand off
 * to the visitor's own apps and `http(s)://` leaves the site (in a new tab),
 * so both are plain anchors. A site-relative PDF is a file in `public/` (the
 * CV), not a route: a plain anchor too, in a new tab, where the browser's own
 * viewer shows it and offers the download; the router must never take it.
 * Everything else is a page or section of this site and goes through
 * `HashLink`, which handles `/page#section` and falls back to `Link`.
 */
export type HrefKind = "mailto" | "external" | "file" | "internal";

export function hrefKind(href: string): HrefKind {
  if (/^(mailto|tel):/i.test(href)) return "mailto";
  if (/^https?:\/\//i.test(href)) return "external";
  if (/\.pdf(?:[?#]|$)/i.test(href)) return "file";
  return "internal";
}
