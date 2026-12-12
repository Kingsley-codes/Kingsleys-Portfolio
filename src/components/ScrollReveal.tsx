"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

type ScrollRevealProps = {
  as?: "div" | "li";
  className?: string;
  direction?: "left" | "right" | "up";
  order?: number;
  children: ReactNode;
};

export default function ScrollReveal({
  as = "div",
  className,
  direction = "up",
  order = 0,
  children,
}: ScrollRevealProps) {
  const anchor = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  const { scrollYProgress } = useScroll({ target: anchor, offset: ["start end", "end start"] });
  const settledAt = 0.29 + order * 0.045;
  const range = [0, 0.035 + 0.055 * order, settledAt, 0.83, 1];
  const reveal = useTransform(scrollYProgress, range, [0.28, 0.28, 1, 1, 0.34]);
  const connection = useTransform(scrollYProgress, [settledAt - 0.14, settledAt + 0.12, 0.86, 1], [0, 1, 1, 0]);
  const drift = useTransform(scrollYProgress, range, [1, 1, 0, 0, -0.58]);
  const x = useTransform(drift, (value) => value * (direction === "left" ? -76 : direction === "right" ? 76 : 0));
  const y = useTransform(drift, (value) => value * (direction === "up" ? 61 : 19));
  const style = { x, y, opacity: reveal, "--connection": connection };
  const Element = as === "li" ? "li" : "div";

  useEffect(() => setReady(true), []);

  return (
    <Element ref={(node: HTMLElement | null) => { anchor.current = node; }} className="reveal-anchor">
      <motion.div className={`scroll-reveal ${className ?? ""}`} style={ready ? style : undefined}>
        {children}
      </motion.div>
    </Element>
  );
}
