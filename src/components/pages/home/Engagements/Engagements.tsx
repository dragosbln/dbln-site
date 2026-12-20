import Reveal from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";
import { engagements } from "@/content/site";
import { richText } from "@/lib/richText";
import styles from "./Engagements.module.css";

/**
 * Landing section 01 (design: the landing reference of 2026-12-17): the
 * three formats of working together, as one bordered row of cards. Its head
 * is what shows at the foot of the first screen, under the hero.
 */
export default function Engagements() {
  return (
    <section
      id="engage"
      className={`section ${styles.section}`}
      aria-labelledby="engage-title"
    >
      <div className="wrap">
        <SectionHead
          num={engagements.num}
          title={engagements.title}
          id="engage-title"
          aside={engagements.aside}
        />
        <Reveal as="ul" className={styles.grid}>
          {engagements.items.map((item) => (
            <li className={styles.card} key={item.id}>
              <p className={styles.num} aria-hidden="true">
                {item.id}
              </p>
              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.body}>{richText(item.body)}</p>
              <p className={styles.when}>{item.when}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
