import CaseDiagram from "@/components/CaseDiagram";
import Reveal from "@/components/Reveal";
import type { CaseStudy } from "@/content/types";
import { richText } from "@/lib/richText";
import styles from "./CaseArticle.module.css";

type CaseArticleProps = {
  caseStudy: CaseStudy;
  /** Zero-based position in the case list — renders as "01", "02", … */
  index: number;
};

/**
 * One portfolio entry, "Casebook" layout: sticky meta rail + main column.
 * The main column's spine is fixed: intro, highlights, the toughest
 * challenge, then the diagram and the testimonial when the entry has them.
 */
export default function CaseArticle({ caseStudy: c, index }: CaseArticleProps) {
  return (
    <Reveal as="article" id={c.id} className={styles.case}>
      <div className={styles.grid}>
        <aside className={styles.rail}>
          <p className={styles.idx} aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </p>
          <dl className={styles.meta}>
            <div className={styles.railRow}>
              <dt>Period</dt>
              <dd>{c.period}</dd>
            </div>
            <div className={styles.railRow}>
              <dt>Role</dt>
              <dd>{c.role}</dd>
            </div>
            <div className={styles.railRow}>
              <dt>Engagement</dt>
              <dd>{c.engagement}</dd>
            </div>
            <div className={styles.railRow}>
              <dt>Stack</dt>
              <dd>
                <ul className={styles.stack}>
                  {c.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </aside>
        <div>
          <p className={styles.sector}>{c.sector}</p>
          <h2 className={styles.name}>{c.name}</h2>
          <p className={styles.intro}>{richText(c.intro)}</p>
          <div className={styles.spine}>
            <h3>Highlights</h3>
            <ul>
              {c.highlights.map((highlight) => (
                <li key={highlight}>{richText(highlight)}</li>
              ))}
            </ul>
          </div>
          <div className={`${styles.spine} ${styles.challenge}`}>
            <h3>The toughest challenge</h3>
            <p>{richText(c.challenge)}</p>
          </div>
          {c.diagram ? (
            <CaseDiagram id={c.id} caption={c.diagram.caption} />
          ) : null}
          {c.proof ? (
            <figure className={styles.proof}>
              <blockquote>
                <p>{c.proof.quote}</p>
              </blockquote>
              <figcaption>
                {c.proof.href ? (
                  <a
                    className={styles.proofName}
                    href={c.proof.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {c.proof.name}
                  </a>
                ) : (
                  <span className={styles.proofName}>{c.proof.name}</span>
                )}
                <span className={styles.proofRole}>{c.proof.role}</span>
              </figcaption>
            </figure>
          ) : null}
        </div>
      </div>
    </Reveal>
  );
}
