/** The parts of a click that say whether it is a plain one (React's and the DOM's events both have them). */
type ClickModifiers = {
  button: number;
  metaKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
};

/** Same rule as Next's Link: new-tab/window clicks stay with the browser. */
export function isModifiedClick(event: ClickModifiers): boolean {
  return (
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  );
}
