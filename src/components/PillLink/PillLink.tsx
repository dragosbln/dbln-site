import type { ReactNode } from "react";
import ArrowIcon from "@/components/ArrowIcon";
import ContentLink from "@/components/ContentLink";
import styles from "./PillLink.module.css";

type PillLinkProps = {
  href: string;
  children: ReactNode;
  /** Appends the arrow, as on the hero's primary button. */
  arrow?: boolean;
  /** Full width, label centred. */
  block?: boolean;
  className?: string;
};

/**
 * The ink pill call to action (the hero's primary button), for any href in
 * content: `ContentLink` renders it by kind (a mailto or an external URL as
 * a plain anchor, external ones in a new tab; a page or section of this
 * site through `HashLink`).
 */
export default function PillLink({
  href,
  children,
  arrow,
  block,
  className,
}: PillLinkProps) {
  const classes = [styles.pill, block ? styles.block : "", className ?? ""]
    .filter(Boolean)
    .join(" ");
  return (
    <ContentLink className={classes} href={href}>
      {arrow ? (
        <>
          {children} <ArrowIcon />
        </>
      ) : (
        children
      )}
    </ContentLink>
  );
}
