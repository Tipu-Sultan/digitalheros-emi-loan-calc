"use client";

/**
 * components/calculator/LoanForm.jsx
 *
 * Renders the right set of ValidatedFields for a given loan preset. All
 * state lives in the parent (CalculatorPage) — this component is purely
 * controlled and has no calculation logic of its own.
 */
import ValidatedField from "@/components/ui/ValidatedField";
import UnitToggle from "@/components/ui/UnitToggle";
import { formatNumberIN } from "@/lib/format";
import {
  sanitizeDigits,
  sanitizeDecimal,
  parseWholeNumber,
  parseDecimalNumber,
  validateAmount,
  validateRate,
  validateTenure,
  validateDownPayment,
} from "@/lib/validation";
import styles from "./LoanForm.module.css";

const TENURE_UNIT_OPTIONS = [
  { label: "Years", value: "years" },
  { label: "Months", value: "months" },
];

export default function LoanForm({
  preset,
  amount,
  onAmountChange,
  downPayment,
  onDownPaymentChange,
  rate,
  onRateChange,
  tenureValue,
  onTenureValueChange,
  tenureUnit,
  onTenureUnitChange,
}) {
  const tenureMin =
    tenureUnit === "years" ? Math.max(1, Math.round(preset.tenureMinMonths / 12)) : preset.tenureMinMonths;
  const tenureMax =
    tenureUnit === "years" ? Math.round(preset.tenureMaxMonths / 12) : preset.tenureMaxMonths;
  const tenureUnitLabel = tenureUnit === "years" ? "yr" : "mo";

  return (
    <div className={styles.form}>
      <ValidatedField
        id="amount"
        label={preset.amountLabel}
        value={amount}
        onCommit={onAmountChange}
        min={preset.amountMin}
        max={preset.amountMax}
        step={preset.amountStep}
        suffix="₹"
        sanitize={sanitizeDigits}
        parse={parseWholeNumber}
        validate={(v) => validateAmount(v, { min: preset.amountMin, max: preset.amountMax })}
        format={(v) => formatNumberIN(v)}
        rangeCaption={`₹${formatNumberIN(preset.amountMin)} – ₹${formatNumberIN(preset.amountMax)}`}
      />

      {preset.hasDownPayment && (
        <ValidatedField
          id="down-payment"
          label={preset.downPaymentLabel}
          value={downPayment}
          onCommit={onDownPaymentChange}
          min={0}
          max={amount}
          step={Math.max(100, Math.round(preset.amountStep / 5))}
          suffix="₹"
          sanitize={sanitizeDigits}
          parse={(raw) => (raw === "" ? 0 : parseWholeNumber(raw))}
          validate={(v) => validateDownPayment(v, { max: amount })}
          format={(v) => formatNumberIN(v)}
          rangeCaption="Optional — reduces the amount financed"
        />
      )}

      <ValidatedField
        id="rate"
        label="Interest rate (per annum)"
        value={rate}
        onCommit={onRateChange}
        min={preset.rateMin}
        max={preset.rateMax}
        step={preset.rateStep}
        suffix="%"
        sanitize={sanitizeDecimal}
        parse={parseDecimalNumber}
        validate={(v) => validateRate(v, { min: preset.rateMin, max: preset.rateMax })}
        format={(v) => String(Math.round(v * 100) / 100)}
        rangeCaption={`${preset.rateMin}% – ${preset.rateMax}% p.a.`}
      />

      <ValidatedField
        id="tenure"
        label="Loan tenure"
        value={tenureValue}
        onCommit={onTenureValueChange}
        min={tenureMin}
        max={tenureMax}
        step={1}
        suffix={tenureUnitLabel}
        sanitize={sanitizeDigits}
        parse={parseWholeNumber}
        validate={(v) =>
          validateTenure(v, { min: tenureMin, max: tenureMax, unitLabel: tenureUnitLabel })
        }
        format={(v) => formatNumberIN(v)}
        rangeCaption={`${formatNumberIN(tenureMin)} – ${formatNumberIN(tenureMax)} ${tenureUnitLabel}`}
        rightElement={
          <UnitToggle
            label="Tenure unit"
            options={TENURE_UNIT_OPTIONS}
            value={tenureUnit}
            onChange={onTenureUnitChange}
          />
        }
      />
    </div>
  );
}
