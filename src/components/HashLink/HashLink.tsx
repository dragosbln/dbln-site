"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { AriaAttributes, MouseEvent, ReactNode } from "react";
import { hashId, resolveHashHref } from "@/lib/hashHref";
import { isModifiedClick } from "@/lib/isModifiedClick";

type HashLinkProps = {
  href: string;
  className?: string;
  /** Replaces the link's text as its accessible name (a context entry that leads to booking). */
  "aria-label"?: string;
  /** Marks the link to the page the visitor is on (the header's `NavLink`). */
  "aria-current"?: AriaAttributes["aria-current"];
  /** Runs before HashLink's own handling (see the composition note below). */
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  /**
   * For a link that means "the section of this name, wherever the visitor
   * is" (the header's call to action): when the current page has a section
   * with the href's id, scroll to that one instead of leaving for the page
   * the href names. The rendered href stays as written.
   */
  preferOnPage?: boolean;
  children: ReactNode;
};

/**
 * `Link` for hrefs that may point at a section (`/#contact`) or at the page
 * the visitor is already on (the logo's `/` on the home page).
 *
 * On the page the href targets, this renders it relative (`#contact`) and
 * handles the click itself: it pushes the hash onto the history and scrolls
 * the section into view. Everywhere else the full href is kept, `Link`
 * navigates and the new page lands on the section.
 *
 * A href that is the current page itself (`/` on `/`, `/work` on `/work`)
 * means that page's top at its clean URL: the click drops whatever hash and
 * query the address bar carries and scrolls to the top. Left to the router
 * it is the same drift as below: on a page loaded at `/#review` the router
 * takes `/` for a hash-only change, rewrites the URL and never scrolls, so
 * the logo looks dead.
 *
 * Why not leave same-page clicks to the router: Next scrolls on a click only
 * when it sees a hash-only change against its own idea of the current URL,
 * and that idea drifts from the address bar. `/#contact` on `/?fbclid=…`
 * differs in query, so the router runs a soft navigation to the same page,
 * finds no changed segment and never scrolls (the relative href fixes that
 * one). After a native fragment jump (the skip link, a hand-edited URL) the
 * router still holds the previous hash, so a click back to that hash is a
 * same-URL navigation for it and nothing moves. Pushing the hash through
 * `history.pushState`, which Next patches to carry its router state and to
 * resync the URL, keeps Back/Forward consistent (a plain `<a href="#…">`
 * would make an entry without that state, and Back from a later client-side
 * navigation then shows the wrong page under the right URL) and leaves the
 * scroll to us. A click while the URL already carries the hash only scrolls,
 * so it adds no duplicate history entry.
 *
 * Modified clicks (new tab, new window) stay with the browser, and a target
 * that is not in the document falls through to `Link`.
 *
 * `preferOnPage` widens "the page the href targets" to any page that has a
 * section with that id: `/#contact` in the header reaches the booking
 * section of /work or /customer-operations-review while the visitor is
 * there, and the home page's from everywhere else.
 *
 * A caller's `onClick` runs first; if it calls `preventDefault()`, the click
 * is the caller's and HashLink does nothing more (no scroll here, and `Link`
 * skips the router on a prevented click too).
 */
export default function HashLink({
  href,
  className,
  "aria-label": ariaLabel,
  "aria-current": ariaCurrent,
  onClick,
  preferOnPage,
  children,
}: HashLinkProps) {
  const pathname = usePathname();
  const { href: resolved, id: samePageId } = resolveHashHref(href, pathname);
  const id = samePageId ?? (preferOnPage ? hashId(href) : null);
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || isModifiedClick(event)) return;
    if (id !== null) {
      const target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      if (window.location.hash !== `#${id}`) {
        window.history.pushState(null, "", `#${id}`);
      }
      target.scrollIntoView();
      return;
    }
    if (href === pathname) {
      event.preventDefault();
      if (window.location.search !== "" || window.location.hash !== "") {
        window.history.pushState(null, "", pathname);
      }
      window.scrollTo(0, 0);
    }
  };
  return (
    <Link
      className={className}
      href={resolved}
      aria-label={ariaLabel}
      aria-current={ariaCurrent}
      onClick={handleClick}
    >
      {children}
    </Link>
  );
}
