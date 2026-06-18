/**
 * components/calculator/ResultBreakdown.jsx
 * Color-coded legend (matching the dial) plus the three headline figures.
 */
import { formatINR } from "@/lib/format";
import styles from "./ResultBreakdown.module.css";

export default function ResultBreakdown({
  principal,
  totalInterest,
  totalPayment,
  principalPct,
  interestPct,
}) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.legend}>
        <span className={styles.legendItem}>
          <span className={styles.dotPrincipal} />
          Principal · {principalPct.toFixed(0)}%
        </span>
        <span className={styles.legendItem}>
          <span className={styles.dotInterest} />
          Interest · {interestPct.toFixed(0)}%
        </span>
      </div>

      <dl className={styles.rows}>
        <div className={styles.row}>
          <dt>Principal</dt>
          <dd className={styles.principalValue}>{formatINR(principal)}</dd>
        </div>
        <div className={styles.row}>
          <dt>Total interest payable</dt>
          <dd className={styles.interestValue}>{formatINR(totalInterest)}</dd>
        </div>
        <div className={`${styles.row} ${styles.totalRow}`}>
          <dt>Total payment</dt>
          <dd>{formatINR(totalPayment)}</dd>
        </div>
      </dl>

      <p className={styles.equation}>
        {formatINR(principal)} principal + {formatINR(totalInterest)} interest
        = <strong>{formatINR(totalPayment)}</strong> total paid
      </p>
    </div>
  );
}
