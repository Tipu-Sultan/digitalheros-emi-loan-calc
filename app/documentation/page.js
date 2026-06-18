/**
 * app/documentation/page.js
 *
 * Everything about how the calculator works lives here instead of on the
 * calculator page itself, so the calculator stays focused on getting you
 * a number quickly. The loan-type reference table below is generated
 * directly from lib/presets.js, so it can never drift out of sync with
 * what the calculator actually does.
 */
import { PRESET_LIST } from "@/lib/presets";
import { formatCompactINR, formatNumberIN } from "@/lib/format";
import styles from "./documentation.module.css";

export const metadata = {
  title: "Documentation",
  description:
    "How the EMI formula works, what each loan type assumes, and how the down payment field and input validation behave.",
};

function tenureRangeLabel(preset) {
  const minYears = Math.round(preset.tenureMinMonths / 12);
  const maxYears = Math.round(preset.tenureMaxMonths / 12);
  if (preset.tenureMaxMonths <= 24) {
    return `${formatNumberIN(preset.tenureMinMonths)}–${formatNumberIN(preset.tenureMaxMonths)} months`;
  }
  return `${minYears}–${maxYears} years`;
}

export default function DocumentationPage() {
  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Documentation</p>
        <h1 className={styles.heading}>How EMI Compass works</h1>
        <p className={styles.lead}>
          This page covers the formula behind every calculation, what each
          loan type assumes, and how the input fields validate what you
          type.
        </p>

        <section className={styles.section}>
          <h2>The EMI formula</h2>
          <p>
            Every loan type uses the same reducing-balance formula banks
            use to work out an equated monthly instalment:
          </p>
          <p className={styles.formula}>
            EMI = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1)
          </p>
          <ul className={styles.definitionList}>
            <li>
              <strong>P</strong> — the principal: the amount actually
              financed (the loan amount, or an item&apos;s price minus any
              down payment).
            </li>
            <li>
              <strong>r</strong> — the monthly interest rate, equal to the
              annual rate divided by 12 and by 100.
            </li>
            <li>
              <strong>n</strong> — the number of monthly instalments (the
              tenure, converted to months).
            </li>
          </ul>
          <p>
            The total amount you pay back is always the principal plus the
            total interest: if you finance ₹50,000 and the total interest
            over the tenure comes to ₹13,895, the total payment shown is
            ₹50,000 + ₹13,895 = ₹63,895 — never just the principal, and
            never just the interest on its own.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Loan types &amp; ranges</h2>
          <p>
            Each loan type restricts its inputs to a sensible range — a
            home loan and a phone purchase shouldn&apos;t share the same
            amount slider. These are the ranges configured for each:
          </p>

          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Loan type</th>
                  <th>Amount range</th>
                  <th>Rate range</th>
                  <th>Tenure range</th>
                  <th>Down payment field</th>
                </tr>
              </thead>
              <tbody>
                {PRESET_LIST.map((preset) => (
                  <tr key={preset.slug}>
                    <td>{preset.name}</td>
                    <td>
                      {formatCompactINR(preset.amountMin)} – {formatCompactINR(preset.amountMax)}
                    </td>
                    <td>
                      {preset.rateMin}% – {preset.rateMax}%
                    </td>
                    <td>{tenureRangeLabel(preset)}</td>
                    <td>{preset.hasDownPayment ? "Yes" : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={styles.section}>
          <h2>How the down payment field works</h2>
          <p>
            Only the Phone &amp; Gadget EMI calculator has a down payment
            field, because that&apos;s how item financing actually works: you
            enter the item&apos;s full price, then how much (if anything)
            you&apos;re paying upfront. The principal that actually accrues
            interest is the price minus that down payment — a ₹40,000
            phone with a ₹5,000 down payment finances ₹35,000, not
            ₹40,000. A 0% interest rate is allowed here too, to cover
            no-cost EMI plans some retailers offer.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Input validation</h2>
          <p>
            Every numeric field — amount, down payment, rate, tenure — is a
            plain text field, not a number field, so it can display a
            formatted value like 5,00,000 while still being freely
            editable. As you type, anything that isn&apos;t a valid digit
            (or, for the rate field, a decimal point) is stripped out
            automatically. If what&apos;s left is outside that field&apos;s allowed
            range, an inline message explains the limit without blocking
            you from continuing to type. If you leave a field empty or
            invalid, it snaps to the nearest valid value as soon as you
            click away, so the calculation never breaks.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Limitations</h2>
          <p>
            Every figure here is an estimate for planning, not a loan
            offer. A real lender&apos;s processing fees, insurance add-ons,
            prepayment charges, or a floating (rather than fixed) rate can
            all change the exact amount you&apos;re actually offered.
          </p>
        </section>
      </div>
    </main>
  );
}
