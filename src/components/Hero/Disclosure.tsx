"use client";

import { useState, type ReactNode } from "react";

type DisclosureProps = {
  /** id of the element this button shows and hides. */
  controls: string;
  className?: string;
  children: ReactNode;
};

/**
 * A disclosure button, the hero's one interactive leaf. It holds nothing but
 * its own `aria-expanded`, closed at first; what it controls stays in the
 * server-rendered HTML and the stylesheet shows or hides it from that
 * attribute (Hero.module.css).
 */
export default function Disclosure({
  controls,
  className,
  children,
}: DisclosureProps) {
  const [expanded, setExpanded] = useState(false);
  return (
    <button
      type="button"
      className={className}
      aria-controls={controls}
      aria-expanded={expanded}
      onClick={() => setExpanded((open) => !open)}
    >
      {children}
    </button>
  );
}
