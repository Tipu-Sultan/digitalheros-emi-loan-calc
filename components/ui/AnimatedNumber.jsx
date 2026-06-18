"use client";

/**
 * components/ui/AnimatedNumber.jsx
 *
 * Smoothly "rolls" a numeric value toward its target instead of snapping
 * instantly. Used for every figure that updates as the user adjusts an
 * input, so the result feels connected to the input instead of flickering.
 */
import { useEffect, useRef, useState } from "react";
import { animate, useReducedMotion } from "framer-motion";

export default function AnimatedNumber({ value, format = (v) => v, duration = 0.6 }) {
  const [display, setDisplay] = useState(value);
  const previousValue = useRef(value);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      previousValue.current = value;
      return;
    }

    const controls = animate(previousValue.current, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: setDisplay,
      onComplete: () => {
        previousValue.current = value;
      },
    });

    return () => controls.stop();
  }, [value, duration, shouldReduceMotion]);

  return <>{format(shouldReduceMotion ? value : display)}</>;
}
