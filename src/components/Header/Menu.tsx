"use client";

import { usePathname } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import CloseIcon from "@/components/CloseIcon";
import MenuIcon from "@/components/MenuIcon";
import styles from "./Header.module.css";

const PANEL_ID = "site-menu";

/** From this width up the links sit in the bar (Header.module.css). */
const LINKS_IN_BAR = "(min-width: 861px)";

type MenuProps = {
  /** The button's accessible name ("Menu"). */
  label: string;
  /** The header's links, rendered by the server. */
  children: ReactNode;
};

/**
 * The header's links and, from 860px down, the button that opens them as a
 * panel under the bar. One set of links for both layouts: they are always
 * in the server-rendered HTML, and the stylesheet lays them out in the bar
 * or shows the panel from the button's `aria-expanded`.
 *
 * The button comes before the links in the document so that Tab moves from
 * it straight into the open panel; the stylesheet places it after the call
 * to action on screen.
 *
 * It closes on a link in the panel, on Escape (focus goes back to the
 * button), on a press anywhere else, and once the links are back in the bar.
 */
export default function Menu({ label, children }: MenuProps) {
  const pathname = usePathname();
  // The page the menu was opened on. Arriving anywhere else (Back and
  // Forward included) leaves it closed without an effect having to say so.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpenOn(null);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      buttonRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (buttonRef.current?.contains(target)) return;
      if (panelRef.current?.contains(target)) return;
      close();
    };
    const linksInBar = window.matchMedia(LINKS_IN_BAR);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    linksInBar.addEventListener("change", close);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      linksInBar.removeEventListener("change", close);
    };
  }, [open]);

  // A link was followed: a section of this page, another page, or the CV
  // in a new tab. In each case the panel has done its job.
  const handlePanelClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      setOpenOn(null);
    }
  };

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className={styles.menuButton}
        aria-label={label}
        aria-controls={PANEL_ID}
        aria-expanded={open}
        onClick={() => setOpenOn(open ? null : pathname)}
      >
        {open ? <CloseIcon size={15} /> : <MenuIcon size={18} />}
      </button>
      <div
        ref={panelRef}
        id={PANEL_ID}
        className={styles.links}
        onClick={handlePanelClick}
      >
        {children}
      </div>
    </>
  );
}
