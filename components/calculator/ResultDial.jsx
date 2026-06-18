"use client";

/**
 * components/calculator/ResultDial.jsx
 *
 * The page's one deliberately bold visual: a speedometer-style dial (a
 * 270° ring with a 90° gap at the bottom) split into a green "principal"
 * arc and a rust "interest" arc, with the monthly EMI centered inside.
 * Reveals once with a spring on mount; after that, the arcs and the
 * number both transition smoothly whenever the inputs change.
 */
import { motion, useReducedMotion } from "framer-motion";
import AnimatedNumber from "@/components/ui/AnimatedNumber";
import { formatINR } from "@/lib/format";
import styles from "./ResultDial.module.css";

const SIZE = 240;
const CENTER = SIZE / 2;
const RADIUS = 96;
const STROKE = 16;
const SWEEP_DEGREES = 270;
const GAP_START_DEGREES = 135; // rotates the dash so the gap sits at the bottom
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const ARC_LENGTH = CIRCUMFERENCE * (SWEEP_DEGREES / 360);
const TICK_COUNT = 12;

function buildTicks() {
  const ticks = [];
  for (let i = 0; i < TICK_COUNT; i += 1) {
    const angleDeg =
      GAP_START_DEGREES + (i / (TICK_COUNT - 1)) * SWEEP_DEGREES;
    const angleRad = (angleDeg * Math.PI) / 180;
    const outerR = RADIUS + STROKE / 2 + 6;
    const innerR = RADIUS + STROKE / 2 + 1;
    ticks.push({
      x1: CENTER + innerR * Math.cos(angleRad),
      y1: CENTER + innerR * Math.sin(angleRad),
      x2: CENTER + outerR * Math.cos(angleRad),
      y2: CENTER + outerR * Math.sin(angleRad),
    });
  }
  return ticks;
}

const TICKS = buildTicks();

export default function ResultDial({ emi, principalPct, interestPct }) {
  const shouldReduceMotion = useReducedMotion();

  const principalDash = ARC_LENGTH * (principalPct / 100);
  const interestDash = ARC_LENGTH * (interestPct / 100);

  return (
    <motion.div
      className={styles.wrapper}
      initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { type: "spring", stiffness: 220, damping: 20 }
      }
    >
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        width="100%"
        height="100%"
        role="img"
        aria-label={`Monthly EMI ${formatINR(emi)}, principal ${principalPct.toFixed(0)} percent, interest ${interestPct.toFixed(0)} percent`}
      >
        {TICKS.map((tick, index) => (
          <line
            key={index}
            x1={tick.x1}
            y1={tick.y1}
            x2={tick.x2}
            y2={tick.y2}
            className={styles.tick}
          />
        ))}

        {/* Background track for the full 270° sweep */}
        <circle
          cx={CENTER}
          cy={CENTER}
          r={RADIUS}
          className={styles.track}
          strokeWidth={STROKE}
          strokeDasharray={`${ARC_LENGTH} ${CIRCUMFERENCE - ARC_LENGTH}`}
          transform={`rotate(${GAP_START_DEGREES} ${CENTER} ${CENTER})`}
        />

        {/* Principal segment: starts at the same point as the track */}
        <circle
          cx={CENTER}
          cy={CENTER}
          r={RADIUS}
          className={styles.principalArc}
          strokeWidth={STROKE}
          strokeDasharray={`${principalDash} ${CIRCUMFERENCE - principalDash}`}
          transform={`rotate(${GAP_START_DEGREES} ${CENTER} ${CENTER})`}
        />

        {/* Interest segment: picks up exactly where the principal arc ends */}
        <circle
          cx={CENTER}
          cy={CENTER}
          r={RADIUS}
          className={styles.interestArc}
          strokeWidth={STROKE}
          strokeDasharray={`${interestDash} ${CIRCUMFERENCE - interestDash}`}
          strokeDashoffset={-principalDash}
          transform={`rotate(${GAP_START_DEGREES} ${CENTER} ${CENTER})`}
        />
      </svg>

      <div className={styles.center}>
        <p className={styles.eyebrow}>Monthly EMI</p>
        <p className={styles.amount}>
          <AnimatedNumber value={emi} format={(v) => formatINR(v)} />
        </p>
        <p className={styles.suffix}>per month</p>
      </div>
    </motion.div>
  );
}
