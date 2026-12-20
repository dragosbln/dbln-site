import { Children, Fragment, type ReactNode } from "react";
import ArrowIcon from "@/components/ArrowIcon";
import ChevronIcon from "@/components/ChevronIcon";
import HashLink from "@/components/HashLink";
import { hero } from "@/content/site";
import { richText } from "@/lib/richText";
import Disclosure from "./Disclosure";
import styles from "./Hero.module.css";

const NOTE_ID = "hero-note";
const PROFILE_ID = "hero-profile";

/** Wraps hyphenated compounds ("early-stage") so a line never breaks at the hyphen. */
function keepCompounds(nodes: ReactNode): ReactNode {
  return Children.map(nodes, (node) =>
    typeof node === "string"
      ? node.split(/(\w+(?:-\w+)+)/).map((part, index) =>
          index % 2 === 1 ? (
            <span key={index} className={styles.compound}>
              {part}
            </span>
          ) : (
            part
          ),
        )
      : node,
  );
}

/**
 * The home hero (design: the landing reference of 2026-12-17): eyebrow,
 * title, the lede with its inline note and the actions on the left; the
 * technical-profile rail on the right, folded behind its toggle once the
 * hero is one column. The note and the rail's rows are always in the HTML;
 * the two `Disclosure` buttons only flip `aria-expanded`. No Reveal: it is
 * above the fold.
 */
export default function Hero() {
  const { note, actions, profile } = hero;
  // "·"-separated eyebrow segments each wrap as a unit; lines may break
  // only after a separator (the space between the nowrap spans).
  const eyebrowSegments = hero.eyebrow.split(" · ");
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className="wrap">
        <p className={styles.eyebrow}>
          <span className={styles.dot} aria-hidden="true" />
          <span className={styles.label}>
            {eyebrowSegments.map((segment, index) => (
              <Fragment key={segment}>
                <span className={styles.segment}>
                  {index < eyebrowSegments.length - 1
                    ? `${segment} ·`
                    : segment}
                </span>
                {index < eyebrowSegments.length - 1 ? " " : null}
              </Fragment>
            ))}
          </span>
        </p>
        <div className={styles.grid}>
          <div>
            <h1 id="hero-title" className={styles.title}>
              {keepCompounds(richText(hero.title))}
            </h1>
            <p className={styles.lede}>
              {hero.lede} {note.before}
              <Disclosure className={styles.noteToggle} controls={NOTE_ID}>
                {note.term}
              </Disclosure>
              {note.after}
            </p>
            <p id={NOTE_ID} className={styles.note} role="note">
              {richText(note.text)}
            </p>
            <div className={styles.actions}>
              <HashLink className={styles.primary} href={actions.primary.href}>
                {actions.primary.label} <ArrowIcon size={15} />
              </HashLink>
              <HashLink className={styles.ghost} href={actions.secondary.href}>
                {actions.secondary.label} <ArrowIcon size={13} />
              </HashLink>
            </div>
          </div>
          <aside className={styles.rail} aria-label={profile.label}>
            <Disclosure className={styles.railToggle} controls={PROFILE_ID}>
              {profile.label} <ChevronIcon />
            </Disclosure>
            <dl id={PROFILE_ID} className={styles.rows}>
              {profile.rows.map((row) => (
                <div className={styles.row} key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>
                    <span>{row.primary}</span>
                    <span>{row.secondary}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
