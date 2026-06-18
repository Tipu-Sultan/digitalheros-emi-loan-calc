/**
 * lib/format.js
 *
 * Small formatting helpers, kept in one place so every number on the site
 * is formatted consistently.
 */

/**
 * Formats a number as Indian Rupees with Indian digit grouping
 * (e.g. ₹12,34,567 instead of ₹1,234,567).
 * @param {number} value
 * @param {{ decimals?: number }} [options]
 * @returns {string}
 */
export function formatINR(value, { decimals = 0 } = {}) {
  const safeValue = Number.isFinite(value) ? value : 0;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals,
  }).format(safeValue);
}

/**
 * Formats a plain number with Indian digit grouping, no currency symbol.
 * @param {number} value
 * @returns {string}
 */
export function formatNumberIN(value) {
  const safeValue = Number.isFinite(value) ? value : 0;
  return new Intl.NumberFormat("en-IN").format(Math.round(safeValue));
}

/**
 * Formats a rupee amount compactly using lakh/crore notation
 * (e.g. ₹40L, ₹2Cr) — used for the documentation reference table, where
 * full digit-grouped figures would make the columns too wide.
 * @param {number} value
 * @returns {string}
 */
export function formatCompactINR(value) {
  const safeValue = Number.isFinite(value) ? value : 0;
  const trim = (n) => (Number.isInteger(n) ? n : Math.round(n * 10) / 10);

  if (safeValue >= 10000000) return `₹${trim(safeValue / 10000000)}Cr`;
  if (safeValue >= 100000) return `₹${trim(safeValue / 100000)}L`;
  if (safeValue >= 1000) return `₹${trim(safeValue / 1000)}K`;
  return `₹${formatNumberIN(safeValue)}`;
}
