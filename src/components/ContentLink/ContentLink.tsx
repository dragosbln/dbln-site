import type { AriaAttributes, ReactNode } from "react";
import HashLink from "@/components/HashLink";
import { hrefKind } from "@/lib/hrefKind";

type ContentLinkProps = {
  href: string;
  className?: string;
  /** Marks the link to the page the visitor is on (the header's `NavLink`). */
  "aria-current"?: AriaAttributes["aria-current"];
  children: ReactNode;
};

/**
 * A link for any href that comes from content, rendered the way its kind
 * needs (`hrefKind`): a mailto is a plain anchor; an external URL and a file
 * of this site (the CV) are plain anchors in a new tab; a page or section of
 * this site goes through `HashLink`. Unstyled: the caller's `className`
 * decides how it looks (`PillLink` is the ink-pill form).
 */
export default function ContentLink({
  href,
  className,
  "aria-current": ariaCurrent,
  children,
}: ContentLinkProps) {
  switch (hrefKind(href)) {
    case "mailto":
      return (
        <a className={className} href={href} aria-current={ariaCurrent}>
          {children}
        </a>
      );
    case "external":
    case "file":
      return (
        <a
          className={className}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-current={ariaCurrent}
        >
          {children}
        </a>
      );
    case "internal":
      return (
        <HashLink className={className} href={href} aria-current={ariaCurrent}>
          {children}
        </HashLink>
      );
  }
}
