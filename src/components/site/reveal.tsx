"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Subtle fade + rise reveal on scroll into view.
 * Respects prefers-reduced-motion. Includes a safety fallback so content
 * is never permanently hidden if the IntersectionObserver doesn't fire.
 */
export function Reveal({
  children,
  delay = 0,
  y = 22,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();

  // Safety: if whileInView never triggers (e.g. print, observer issue),
  // force visible after a short delay so content is never stuck hidden.
  const [force, setForce] = React.useState(false);
  React.useEffect(() => {
    if (reduce) return;
    const id = window.setTimeout(() => setForce(true), 1400);
    return () => window.clearTimeout(id);
  }, [reduce]);

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      animate={force ? { opacity: 1, y: 0 } : undefined}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
