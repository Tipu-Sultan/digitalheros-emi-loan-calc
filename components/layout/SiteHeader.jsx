import Link from "next/link";
import { Compass, Mail, ArrowUpRight } from "lucide-react";
import styles from "./SiteHeader.module.css";

/**
 * components/layout/SiteHeader.jsx
 *
 * Two stacked bars:
 *  1. A slim top bar carrying the two mandatory Digital Heroes trial
 *     requirements — the developer's name/email and the "Built for
 *     Digital Heroes" button — so they're the very first thing on the
 *     page, not buried in the footer.
 *  2. The main brand + navigation bar underneath.
 */

const DEVELOPER_NAME = "Tipu Sultan";
const DEVELOPER_EMAIL = "teepukhan729@gmail.com";
const DIGITAL_HEROES_URL = "https://digitalheroesco.com";

export default function SiteHeader() {
  return (
    <header>
      <div className={styles.creditBar}>
        <div className={styles.creditInner}>
          <p className={styles.developer}>
            <span className={styles.developerName}>{DEVELOPER_NAME}</span>
            <a href={`mailto:${DEVELOPER_EMAIL}`} className={styles.developerEmail}>
              <Mail size={13} aria-hidden="true" />
              {DEVELOPER_EMAIL}
            </a>
          </p>

          <a
            href={DIGITAL_HEROES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.heroesButton}
          >
            Built for Digital Heroes
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className={styles.mainBar}>
        <div className={styles.mainInner}>
          <Link href="/" className={styles.brand}>
            <Compass size={20} strokeWidth={2.25} aria-hidden="true" />
            <span>EMI Compass</span>
          </Link>

          <nav aria-label="Site">
            <Link href="/documentation" className={styles.navLink}>
              Documentation
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
