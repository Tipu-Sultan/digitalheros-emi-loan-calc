"use client";

/**
 * components/calculator/Calculator.jsx
 *
 * One calculator, one engine. A dropdown picks which loan preset (see
 * lib/presets.js) is active; switching it resets the inputs to that
 * preset's sensible defaults, since a "Loan amount" range that makes
 * sense for a personal loan doesn't make sense for a home loan.
 */
import { useMemo, useState } from "react";
import LoanTypeSelect from "@/components/calculator/LoanTypeSelect";
import LoanForm from "@/components/calculator/LoanForm";
import ResultDial from "@/components/calculator/ResultDial";
import ResultBreakdown from "@/components/calculator/ResultBreakdown";
import { getPreset } from "@/lib/presets";
import {
  calculateEMI,
  tenureToMonths,
  monthsToTenure,
  getBreakdownPercentages,
} from "@/lib/calculations";
import { formatINR, formatNumberIN } from "@/lib/format";
import styles from "./Calculator.module.css";

function buildInitialState(preset) {
  return {
    amount: preset.amountDefault,
    downPayment: preset.downPaymentDefault ?? 0,
    rate: preset.rateDefault,
    tenureUnit: preset.tenureUnitDefault,
    tenureValue: monthsToTenure(preset.tenureDefaultMonths, preset.tenureUnitDefault),
  };
}

export default function Calculator() {
  const [presetKey, setPresetKey] = useState("personal-loan");
  const preset = getPreset(presetKey);
  const [fields, setFields] = useState(() => buildInitialState(preset));

  const handlePresetChange = (nextKey) => {
    setPresetKey(nextKey);
    setFields(buildInitialState(getPreset(nextKey)));
  };

  const handleTenureUnitChange = (nextUnit) => {
    if (nextUnit === fields.tenureUnit) return;
    const currentMonths = tenureToMonths(fields.tenureValue, fields.tenureUnit);
    setFields((prev) => ({
      ...prev,
      tenureUnit: nextUnit,
      tenureValue: monthsToTenure(currentMonths, nextUnit),
    }));
  };

  const handleAmountChange = (next) => {
    setFields((prev) => ({
      ...prev,
      amount: next,
      // Down payment can never exceed the (possibly new, smaller) price.
      downPayment:
        preset.hasDownPayment && prev.downPayment > next ? next : prev.downPayment,
    }));
  };

  const principal = preset.hasDownPayment
    ? Math.max(0, fields.amount - fields.downPayment)
    : fields.amount;

  const tenureMonths = tenureToMonths(fields.tenureValue, fields.tenureUnit);

  const { emi, totalPayment, totalInterest } = useMemo(
    () => calculateEMI(principal, fields.rate, tenureMonths),
    [principal, fields.rate, tenureMonths]
  );

  const { principalPct, interestPct } = useMemo(
    () => getBreakdownPercentages(principal, totalInterest),
    [principal, totalInterest]
  );

  const summaryLine = preset.hasDownPayment
    ? `${formatINR(principal)} financed over ${formatNumberIN(tenureMonths)} months at ${fields.rate}% p.a.`
    : `${formatINR(principal)} over ${formatNumberIN(tenureMonths)} months at ${fields.rate}% p.a.`;

  return (
    <section className={styles.panelSection}>
      <div className={styles.panel}>
        <div className={styles.formCol}>
          <LoanTypeSelect value={presetKey} onChange={handlePresetChange} />

          <p className={styles.colLabel}>{preset.heading}</p>
          <p className={styles.colDescription}>{preset.description}</p>

          <LoanForm
            preset={preset}
            amount={fields.amount}
            onAmountChange={handleAmountChange}
            downPayment={fields.downPayment}
            onDownPaymentChange={(v) => setFields((prev) => ({ ...prev, downPayment: v }))}
            rate={fields.rate}
            onRateChange={(v) => setFields((prev) => ({ ...prev, rate: v }))}
            tenureValue={fields.tenureValue}
            onTenureValueChange={(v) => setFields((prev) => ({ ...prev, tenureValue: v }))}
            tenureUnit={fields.tenureUnit}
            onTenureUnitChange={handleTenureUnitChange}
          />
        </div>

        <div className={styles.resultCol}>
          <p className={styles.summaryLine}>{summaryLine}</p>
          <ResultDial emi={emi} principalPct={principalPct} interestPct={interestPct} />
          <ResultBreakdown
            principal={principal}
            totalInterest={totalInterest}
            totalPayment={totalPayment}
            principalPct={principalPct}
            interestPct={interestPct}
          />
        </div>
      </div>
    </section>
  );
}
