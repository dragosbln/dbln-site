"use client";

import { usePathname } from "next/navigation";
import ContentLink from "@/components/ContentLink";
import type { NavItem } from "@/content/types";
import { currentPage } from "@/lib/currentPage";
import styles from "./Header.module.css";

type NavLinkProps = {
  item: NavItem;
};

/**
 * A header link that knows where the visitor is: on the page it leads to
 * (and on the pages under it, an article for Writing) it carries
 * `aria-current`, which is also what the stylesheet highlights it by. The
 * header's client leaf: the pathname is only known per page.
 */
export default function NavLink({ item }: NavLinkProps) {
  const pathname = usePathname();
  return (
    <ContentLink
      className={styles.link}
      href={item.href}
      aria-current={currentPage(item.href, pathname)}
    >
      {item.label}
    </ContentLink>
  );
}
