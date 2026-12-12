"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

type ScrollRevealProps = {
  as?: "div" | "li";
  className?: string;
  direction?: "left" | "right" | "up";
  effect?: "slide" | "roll" | "bounce" | "tilt";
  enter?: boolean;
  order?: number;
  distance?: number;
  stagger?: number;
  children: ReactNode;
};

export default function ScrollReveal({
  as = "div",
  className,
  direction = "up",
  effect = "slide",
  enter = false,
  order = 0,
  distance,
  stagger = 1,
  children,
}: ScrollRevealProps) {
  const anchor = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  const { scrollYProgress } = useScroll({ target: anchor, offset: ["start end", "end start"] });
  const spacing = order * stagger;
  const settledAt = 0.29 + spacing * 0.045;
  const range = [0, 0.035 + 0.055 * spacing, settledAt, 0.83, 1];
  const reveal = useTransform(scrollYProgress, range, [0.28, 0.28, 1, 1, 0.34]);
  const connection = useTransform(scrollYProgress, [settledAt - 0.14, settledAt + 0.12, 0.86, 1], [0, 1, 1, 0]);
  const bounceRange = [0, settledAt - 0.07, settledAt, settledAt + 0.055, 0.77, 0.84, 1];
  const drift = useTransform(scrollYProgress, effect === "bounce" ? bounceRange : range, effect === "bounce"
    ? [1, -0.2, 0.07, 0, 0, 0.15, -0.74]
    : [1, 1, 0, 0, -0.8]);
  const side = direction === "left" ? -1 : direction === "right" ? 1 : 0;
  const x = useTransform(drift, (value) => value * side * (effect === "roll" ? 112 : 76));
  const verticalTravel = distance ?? (effect === "bounce" ? 110 : direction === "up" ? 66 : 32);
  const y = useTransform(drift, (value) => value * verticalTravel);
  const rotate = useTransform(drift, (value) => value * (effect === "roll" ? 28 * (side || 1) : 0));
  const rotateX = useTransform(drift, (value) => value * (effect === "tilt" ? 32 : 0));
  const scale = useTransform(drift, (value) => 1 - Math.abs(value) * (effect === "slide" ? 0 : 0.13));
  const style = { x, y, rotate, rotateX, scale, opacity: reveal, "--connection": connection };
  const Element = as === "li" ? "li" : "div";

  useEffect(() => setReady(true), []);

  return (
    <Element ref={(node: HTMLElement | null) => { anchor.current = node; }} className="reveal-anchor" data-motion={effect} data-enter={enter || undefined}>
      <motion.div className={`scroll-reveal ${className ?? ""}`} style={ready ? style : undefined}>
        {children}
      </motion.div>
    </Element>
  );
}
