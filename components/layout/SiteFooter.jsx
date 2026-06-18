import Link from "next/link";
import { Compass, Mail, ArrowUpRight } from "lucide-react";
import styles from "./SiteFooter.module.css";

/**
 * components/layout/SiteFooter.jsx
 *
 * Repeats the two mandatory Digital Heroes trial requirements — the
 * developer's name/email and the "Built for Digital Heroes" button —
 * here too, in addition to the top credit bar in SiteHeader.jsx, so
 * they're visible whether someone checks the top or the bottom of the
 * page.
 */

const DEVELOPER_NAME = "Tipu Sultan";
const DEVELOPER_EMAIL = "teepukhan729@gmail.com";
const DIGITAL_HEROES_URL = "https://digitalheroesco.com";

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brandBlock}>
            <span className={styles.brand}>
              <Compass size={18} strokeWidth={2.25} aria-hidden="true" />
              EMI Compass
            </span>
            <p className={styles.tagline}>
              Free EMI calculators for every kind of loan and instalment
              purchase.
            </p>
          </div>

          <div className={styles.contactBlock}>
            <p className={styles.navHeading}>Built by</p>
            <p className={styles.developerName}>{DEVELOPER_NAME}</p>
            <a href={`mailto:${DEVELOPER_EMAIL}`} className={styles.developerEmail}>
              <Mail size={14} aria-hidden="true" />
              {DEVELOPER_EMAIL}
            </a>
          </div>

          <div className={styles.linksBlock}>
            <p className={styles.navHeading}>Site</p>
            <Link href="/" className={styles.footerLink}>
              Calculator
            </Link>
            <Link href="/documentation" className={styles.footerLink}>
              Documentation
            </Link>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>
            Figures are estimates for planning, not a loan offer.
          </p>
          <a
            href={DIGITAL_HEROES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.heroesButton}
          >
            Built for Digital Heroes
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
