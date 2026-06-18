"use client";

/**
 * components/calculator/LoanTypeSelect.jsx
 *
 * A single dropdown that switches which loan preset the calculator below
 * is configured for. This is what replaced five separate page routes —
 * one page, one engine, the preset just changes underneath it.
 */
import { ChevronDown } from "lucide-react";
import { PRESET_LIST } from "@/lib/presets";
import styles from "./LoanTypeSelect.module.css";

export default function LoanTypeSelect({ value, onChange }) {
  return (
    <div className={styles.field}>
      <label htmlFor="loan-type" className={styles.label}>
        Loan type
      </label>
      <div className={styles.selectWrap}>
        <select
          id="loan-type"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={styles.select}
        >
          {PRESET_LIST.map((preset) => (
            <option key={preset.slug} value={preset.slug}>
              {preset.name}
            </option>
          ))}
        </select>
        <ChevronDown size={18} className={styles.chevron} aria-hidden="true" />
      </div>
    </div>
  );
}
