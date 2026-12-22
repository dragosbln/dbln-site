/**
 * Whether a header link leads to where the visitor already is, as the value
 * for the link's `aria-current`: "page" on that page itself, "true" on a
 * page under it (an article under /blog), undefined everywhere else.
 *
 * Only a page of this site other than the home page can be current. A
 * section link ("/#review"), a file ("/cv.pdf") and an external URL never
 * are: they don't name the page the visitor is reading.
 */
export function currentPage(
  href: string,
  pathname: string,
): "page" | "true" | undefined {
  if (!/^\/[^#?.]+$/.test(href)) return undefined;
  if (pathname === href) return "page";
  return pathname.startsWith(`${href}/`) ? "true" : undefined;
}
