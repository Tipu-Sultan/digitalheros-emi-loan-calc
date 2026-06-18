"use client";

/**
 * components/ui/UnitToggle.jsx
 * A small segmented control for choosing between exactly two options.
 */
import styles from "./UnitToggle.module.css";

export default function UnitToggle({ options, value, onChange, label }) {
  return (
    <div role="group" aria-label={label} className={styles.group}>
      {options.map((option) => {
        const isActive = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            aria-pressed={isActive}
            className={isActive ? styles.optionActive : styles.option}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
