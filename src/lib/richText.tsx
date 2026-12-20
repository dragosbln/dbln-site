import type { ReactNode } from "react";
import ContentLink from "@/components/ContentLink";

const TOKEN = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)\s]+\))/g;
const LINK = /^\[([^\]]+)\]\(([^)\s]+)\)$/;

/**
 * Renders the inline-markup subset used by content strings in src/content/:
 * **text** -> <strong> (stat emphasis), *text* -> <em>, and
 * [label](href) -> a link through `ContentLink` (a page or section of this
 * site, an external URL in a new tab, a file). No nesting. The link is
 * unstyled here: the element that renders the string styles its own `a`.
 * Anything richer belongs in a component, not a content string.
 */
export function richText(text: string): ReactNode {
  return text.split(TOKEN).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={i}>{part.slice(1, -1)}</em>;
    }
    const link = LINK.exec(part);
    if (link) {
      return (
        <ContentLink key={i} href={link[2]}>
          {link[1]}
        </ContentLink>
      );
    }
    return part;
  });
}
