type MenuIconProps = {
  size?: number;
};

/**
 * Decorative three-line glyph for the header's menu button. Same drawing
 * conventions as `CloseIcon`, which takes its place while the menu is open.
 */
export default function MenuIcon({ size = 18 }: MenuIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}
