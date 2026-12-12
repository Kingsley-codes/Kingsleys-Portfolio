"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

export default function HeroMotion({ copy, graph }: { copy: ReactNode; graph: ReactNode }) {
  const hero = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start 72px", "end 72px"] });
  const copyX = useTransform(scrollYProgress, [0, 0.15, 0.95], [0, 0, -85]);
  const graphX = useTransform(scrollYProgress, [0, 0.15, 0.95], [0, 0, 81]);
  const graphY = useTransform(scrollYProgress, [0, 0.92], [0, 90]);
  const graphScale = useTransform(scrollYProgress, [0, 0.96], [1, 0.91]);
  const opacity = useTransform(scrollYProgress, [0, 0.23, 0.96], [1, 1, 0.24]);

  return (
    <div className="hero-grid" ref={hero}>
      <motion.div className="hero-motion hero-motion-copy" style={{ x: copyX, opacity }}>{copy}</motion.div>
      <motion.div className="hero-motion hero-motion-graph" style={{ x: graphX, y: graphY, scale: graphScale, opacity }}>{graph}</motion.div>
    </div>
  );
}
