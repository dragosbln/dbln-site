"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";
import { isModifiedClick } from "@/lib/isModifiedClick";
import { type AskedUrl, urlToRestore } from "@/lib/landedUrl";

/** How long a clicked link may take to land before its target is forgotten. */
const LANDING_WINDOW_MS = 30_000;

/**
 * Keeps the address bar on the URL a clicked link asked for. Renders
 * nothing; mounted once, in the root layout.
 *
 * Why it exists: Next (16.2) remembers the page a visit started on together
 * with that first URL's query and hash, and for the lifetime of its route
 * cache (five minutes) it sends every link to that page back to that full
 * URL. Open the site at `/#review`, read /work, press the logo, and the
 * address bar says `/#review` again; land on an article through a deep link
 * to a heading and every later link to the article carries that hash; land
 * on `/?utm_source=…` and the campaign tag comes back with each return to
 * the home page. The cache entry can't be corrected from outside (a refresh
 * keeps it), so the URL is: each plain click on a link of this site is
 * remembered, and when the router lands on that link's page with another
 * query or hash, the link's own are put back through `history.replaceState`,
 * which Next patches to resync its router state.
 *
 * It runs as a layout effect, after the router has pushed its URL and
 * before any page effect reads `location` (the blog list's `?tag=`). Back
 * and Forward are never touched: a traversal forgets the remembered link.
 * Remove this when Next stops seeding its route cache with the landing
 * URL's query and hash (`createInitialRouterState` → `discoverKnownRoute`).
 */
export default function LinkTargetGuard() {
  const pathname = usePathname();
  const asked = useRef<(AskedUrl & { at: number }) | null>(null);

  useEffect(() => {
    const remember = (event: MouseEvent) => {
      asked.current = null;
      if (isModifiedClick(event) || !(event.target instanceof Element)) return;
      const anchor = event.target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.target !== "" && anchor.target !== "_self") return;
      if (anchor.origin !== window.location.origin) return;
      asked.current = {
        pathname: anchor.pathname,
        rest: anchor.search + anchor.hash,
        at: performance.now(),
      };
    };
    const forget = () => {
      asked.current = null;
    };
    // Capture phase: the link's own handler may stop the event.
    document.addEventListener("click", remember, true);
    window.addEventListener("popstate", forget);
    return () => {
      document.removeEventListener("click", remember, true);
      window.removeEventListener("popstate", forget);
    };
  }, []);

  useLayoutEffect(() => {
    const click = asked.current;
    asked.current = null;
    if (click === null || performance.now() - click.at > LANDING_WINDOW_MS) return;
    const url = urlToRestore(click, {
      pathname,
      search: window.location.search,
      hash: window.location.hash,
    });
    if (url !== null) window.history.replaceState(null, "", url);
  }, [pathname]);

  return null;
}
