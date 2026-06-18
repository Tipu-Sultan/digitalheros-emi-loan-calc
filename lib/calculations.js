/**
 * lib/calculations.js
 *
 * Pure, framework-free math for EMI (Equated Monthly Instalment).
 * No React, no UI — just numbers in, numbers out, so it's trivial to
 * reuse across every loan-type page and easy to unit test.
 */

/**
 * Standard amortising-loan EMI formula:
 *
 *   EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
 *
 * @param {number} principal         Amount actually borrowed/financed
 * @param {number} annualRatePercent Annual interest rate, e.g. 9.5 for 9.5%
 * @param {number} tenureMonths      Number of monthly instalments
 * @returns {{ emi: number, totalPayment: number, totalInterest: number }}
 */
export function calculateEMI(principal, annualRatePercent, tenureMonths) {
  const P = Number(principal) || 0;
  const annualRate = Number(annualRatePercent) || 0;
  const n = Math.round(Number(tenureMonths)) || 0;

  if (P <= 0 || n <= 0) {
    return { emi: 0, totalPayment: 0, totalInterest: 0 };
  }

  // A 0% loan is just the principal split evenly across the term.
  if (annualRate <= 0) {
    const emi = P / n;
    return { emi, totalPayment: P, totalInterest: 0 };
  }

  const r = annualRate / 12 / 100;
  const factor = Math.pow(1 + r, n);
  const emi = (P * r * factor) / (factor - 1);
  const totalPayment = emi * n;
  const totalInterest = totalPayment - P;

  return { emi, totalPayment, totalInterest };
}

/**
 * Converts a tenure expressed in years to months, or passes months through.
 * @param {number} value
 * @param {'years' | 'months'} unit
 * @returns {number} tenure in months
 */
export function tenureToMonths(value, unit) {
  const n = Number(value) || 0;
  return unit === "years" ? Math.round(n * 12) : Math.round(n);
}

/**
 * Converts a tenure in months back to the equivalent whole-number value in
 * the given display unit. Used when a user switches the years/months
 * toggle so the underlying month count is preserved as closely as possible.
 * @param {number} months
 * @param {'years' | 'months'} unit
 * @returns {number}
 */
export function monthsToTenure(months, unit) {
  if (unit === "years") return Math.max(1, Math.round(months / 12));
  return Math.max(1, Math.round(months));
}

/**
 * Principal vs interest as percentages of the total payment. Always sums
 * to 100 (or 0 when there's nothing to show yet).
 * @param {number} principal
 * @param {number} totalInterest
 * @returns {{ principalPct: number, interestPct: number }}
 */
export function getBreakdownPercentages(principal, totalInterest) {
  const total = principal + totalInterest;
  if (total <= 0) return { principalPct: 0, interestPct: 0 };

  const principalPct = (principal / total) * 100;
  return { principalPct, interestPct: 100 - principalPct };
}
