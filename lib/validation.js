/**
 * lib/validation.js
 *
 * Every numeric field on this site is a plain <input type="text">, not
 * type="number" — that's what lets us show formatted values like
 * "5,00,000" while the user is typing. Because the browser no longer
 * enforces "this is a number" for us, every field's typing, parsing, and
 * range-checking goes through the helpers below instead of being handled
 * ad hoc inside components.
 */

import { formatINR, formatNumberIN } from "./format";

/**
 * Strips everything except digits — used while typing into whole-number
 * fields (amounts, tenure in months/years). Commas, currency symbols, and
 * letters a user pastes in are all removed.
 * @param {string} raw
 * @returns {string}
 */
export function sanitizeDigits(raw) {
  return String(raw).replace(/[^0-9]/g, "");
}

/**
 * Strips everything except digits and a single decimal point — used while
 * typing into decimal fields (interest rate). If more than one "." is
 * present, only the first is kept.
 * @param {string} raw
 * @returns {string}
 */
export function sanitizeDecimal(raw) {
  const cleaned = String(raw).replace(/[^0-9.]/g, "");
  const firstDot = cleaned.indexOf(".");
  if (firstDot === -1) return cleaned;
  return (
    cleaned.slice(0, firstDot + 1) +
    cleaned.slice(firstDot + 1).replace(/\./g, "")
  );
}

/**
 * Parses a sanitized whole-number string. Returns NaN (never throws) so
 * callers can check Number.isNaN() rather than catching exceptions.
 * @param {string} raw
 * @returns {number}
 */
export function parseWholeNumber(raw) {
  const digits = sanitizeDigits(raw);
  if (digits === "") return NaN;
  return Number(digits);
}

/**
 * Parses a sanitized decimal string.
 * @param {string} raw
 * @returns {number}
 */
export function parseDecimalNumber(raw) {
  const cleaned = sanitizeDecimal(raw);
  if (cleaned === "" || cleaned === ".") return NaN;
  return Number(cleaned);
}

/**
 * Clamps a number into [min, max]. Falls back to min when the value isn't
 * a finite number at all (e.g. the field was left empty).
 * @param {number} value
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
export function clampToRange(value, min, max) {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

/**
 * Validates a parsed amount against its allowed range, returning a
 * human-readable error message, or null when the value is valid.
 * @param {number} value
 * @param {{ min: number, max: number }} bounds
 * @returns {string | null}
 */
export function validateAmount(value, { min, max }) {
  if (Number.isNaN(value)) return "Enter an amount.";
  if (value < min) return `Minimum is ${formatINR(min)}.`;
  if (value > max) return `Maximum is ${formatINR(max)}.`;
  return null;
}

/**
 * Validates a parsed interest rate against its allowed range.
 * @param {number} value
 * @param {{ min: number, max: number }} bounds
 * @returns {string | null}
 */
export function validateRate(value, { min, max }) {
  if (Number.isNaN(value)) return "Enter an interest rate.";
  if (value < min) return `Minimum rate is ${min}%.`;
  if (value > max) return `Maximum rate is ${max}%.`;
  return null;
}

/**
 * Validates a parsed tenure against its allowed range.
 * @param {number} value
 * @param {{ min: number, max: number, unitLabel: string }} bounds
 * @returns {string | null}
 */
export function validateTenure(value, { min, max, unitLabel }) {
  if (Number.isNaN(value)) return "Enter a tenure.";
  if (value < min) return `Minimum tenure is ${formatNumberIN(min)} ${unitLabel}.`;
  if (value > max) return `Maximum tenure is ${formatNumberIN(max)} ${unitLabel}.`;
  return null;
}

/**
 * Validates an optional down payment: it must not be negative, and (since
 * it's subtracted from a price) it must leave at least a token amount of
 * principal behind to finance.
 * @param {number} value
 * @param {{ max: number }} bounds
 * @returns {string | null}
 */
export function validateDownPayment(value, { max }) {
  if (Number.isNaN(value)) return null; // empty down payment is fine, treated as 0
  if (value < 0) return "Down payment can't be negative.";
  if (value > max) return "Down payment can't exceed the price.";
  return null;
}
