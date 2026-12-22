import { Children, type ReactNode } from "react";

/**
 * Wraps hyphenated compounds ("early-stage", "Cluj-Napoca") in a span of
 * `className`, which the caller's stylesheet sets to `white-space: nowrap`,
 * so a line never breaks at the hyphen. The text itself keeps its plain
 * hyphen: a non-breaking one in the content would stop the word matching a
 * search for it.
 */
export function keepCompounds(nodes: ReactNode, className: string): ReactNode {
  return Children.map(nodes, (node) =>
    typeof node === "string"
      ? node.split(/(\w+(?:-\w+)+)/).map((part, index) =>
          index % 2 === 1 ? (
            <span key={index} className={className}>
              {part}
            </span>
          ) : (
            part
          ),
        )
      : node,
  );
}
