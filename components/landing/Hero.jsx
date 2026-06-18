import ResultDial from "@/components/calculator/ResultDial";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Free · No signup · Instant</p>
          <h1 className={styles.heading}>
            Know your monthly number before you sign anything.
          </h1>
          <p className={styles.subhead}>
            One calculator, every everyday situation: a personal loan, a
            home loan, a car loan, a phone or gadget bought on EMI, or an
            education loan. Pick a loan type below and see the exact
            monthly instalment, not just a rough guess.
          </p>
        </div>

        <div className={styles.visual} aria-hidden="true">
          <ResultDial emi={10501} principalPct={79} interestPct={21} />
        </div>
      </div>
    </section>
  );
}
