import HashLink from "@/components/HashLink";
import Logo from "@/components/Logo";
import { nav, site } from "@/content/site";
import Menu from "./Menu";
import NavLink from "./NavLink";
import styles from "./Header.module.css";

/**
 * The sticky bar: the brand, the links and the call to action. From 860px
 * down the links leave the bar for a panel that `Menu`'s button opens; the
 * button sits to the right of the call to action. Both client leaves
 * (`Menu`, `NavLink`) take their content from here, so every link is in the
 * server-rendered HTML.
 */
export default function Header() {
  return (
    <header className={styles.bar}>
      <div className={styles.inner}>
        <HashLink className={styles.brand} href="/">
          <Logo className={styles.mark} />
          <span className={styles.name}>
            {site.name}{" "}
            <span className={styles.co}>/ {site.companyShort}</span>
          </span>
        </HashLink>
        <nav className={styles.nav} aria-label="Main">
          <Menu label={nav.menuLabel}>
            {nav.links.map((link) => (
              <NavLink key={link.href} item={link} />
            ))}
          </Menu>
          <HashLink className={styles.cta} href={nav.cta.href} preferOnPage>
            {nav.cta.label}
          </HashLink>
        </nav>
      </div>
    </header>
  );
}
