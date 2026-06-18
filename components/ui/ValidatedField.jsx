"use client";

/**
 * components/ui/ValidatedField.jsx
 *
 * Every numeric input on the site (amount, down payment, rate, tenure)
 * goes through this one component. It is deliberately type="text", not
 * type="number" — that's what lets it display a formatted value like
 * "5,00,000" while still being freely editable. All the actual parsing,
 * sanitizing, and range-checking is delegated to plain functions (from
 * lib/validation.js) passed in as props, so this component has no
 * field-specific logic baked into it.
 *
 * Behaviour:
 *  - On every keystroke: sanitize the raw text, parse it, validate it.
 *    If valid, the parent's value updates immediately (so the result
 *    recalculates live). If invalid, the parent's last valid value is
 *    left alone and an inline error explains why, without blocking typing.
 *  - On blur: if the field is empty or invalid, it snaps back to the
 *    nearest valid value instead of leaving the form in a broken state.
 *  - The slider is a second way to set the same value; since it's
 *    constrained by min/max natively, it never produces an invalid state.
 */
import { useEffect, useRef, useState } from "react";
import { clampToRange } from "@/lib/validation";
import styles from "./ValidatedField.module.css";

export default function ValidatedField({
  id,
  label,
  value,
  onCommit,
  min,
  max,
  step = 1,
  sanitize,
  parse,
  validate,
  format,
  suffix,
  rangeCaption,
  showSlider = true,
  rightElement = null,
}) {
  const [raw, setRaw] = useState(format(value));
  const [error, setError] = useState(null);
  const focused = useRef(false);

  // Keep the text field in sync when the value changes from outside
  // (the slider, or a tenure-unit conversion) — but only while the user
  // isn't actively typing in it, so we never fight their cursor.
  useEffect(() => {
    if (!focused.current) {
      setRaw(format(value));
    }
  }, [value, format]);

  const handleTextChange = (event) => {
    const cleaned = sanitize(event.target.value);
    setRaw(cleaned);

    const parsed = parse(cleaned);
    const validationError = validate(parsed);
    setError(validationError);

    if (!validationError) {
      onCommit(parsed);
    }
  };

  const handleFocus = () => {
    focused.current = true;
  };

  const handleBlur = () => {
    focused.current = false;
    const parsed = parse(raw);
    const validationError = validate(parsed);

    if (validationError || Number.isNaN(parsed)) {
      const clamped = clampToRange(parsed, min, max);
      setRaw(format(clamped));
      setError(null);
      onCommit(clamped);
      return;
    }

    setRaw(format(value));
    setError(null);
  };

  const handleSliderChange = (event) => {
    const next = Number(event.target.value);
    setError(null);
    onCommit(next);
  };

  return (
    <div className={styles.field}>
      <div className={styles.headerRow}>
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
        {rightElement}
      </div>

      <div className={`${styles.inputRow} ${error ? styles.inputRowError : ""}`}>
        <input
          id={id}
          type="text"
          inputMode={step < 1 ? "decimal" : "numeric"}
          value={raw}
          onChange={handleTextChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={styles.input}
        />
        {suffix && <span className={styles.suffix}>{suffix}</span>}
      </div>

      {error ? (
        <p id={`${id}-error`} role="alert" className={styles.error}>
          {error}
        </p>
      ) : (
        rangeCaption && <p className={styles.caption}>{rangeCaption}</p>
      )}

      {showSlider && (
        <input
          type="range"
          aria-label={label}
          min={min}
          max={max}
          step={step}
          value={clampToRange(value, min, max)}
          onChange={handleSliderChange}
          className={styles.slider}
        />
      )}
    </div>
  );
}
