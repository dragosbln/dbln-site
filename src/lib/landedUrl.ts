/** What a clicked link asked for: its page, and the query and hash after it. */
export type AskedUrl = { pathname: string; rest: string };

/**
 * The URL the address bar should be put back to after a link click landed,
 * or null when nothing needs changing: the visitor landed on another page
 * than the link's (not that click's navigation), or already on exactly what
 * the link asked for. For `LinkTargetGuard`.
 */
export function urlToRestore(
  asked: AskedUrl | null,
  landed: { pathname: string; search: string; hash: string },
): string | null {
  if (asked === null || asked.pathname !== landed.pathname) return null;
  if (landed.search + landed.hash === asked.rest) return null;
  return asked.pathname + asked.rest;
}
