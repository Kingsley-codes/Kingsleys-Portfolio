"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";

export default function HeroMotion({ copy, graph }: { copy: ReactNode; graph: ReactNode }) {
  const [compact, setCompact] = useState(false);
  const { scrollY } = useScroll();
  const split = [0, 12, 135, 340, 580];
  const copyX = useTransform(scrollY, split, compact ? [0, 0, -44, -86, -86] : [0, 0, -85, -190, -230]);
  const copyRotation = useTransform(scrollY, split, compact ? [0, 0, -5, -10, -10] : [0, 0, -4, -9, -11]);
  const copyOpacity = useTransform(scrollY, [0, 100, 465], [1, 1, 0.21]);
  const graphX = useTransform(scrollY, split, compact ? [0, 0, 36, 0, 0] : [0, 0, 84, 158, 225]);
  const graphY = useTransform(scrollY, split, compact ? [0, 0, -24, 0, 0] : [0, 0, 47, 74, 95]);
  const graphRotation = useTransform(scrollY, split, compact ? [0, 0, 5, 0, 0] : [0, 0, 4, 7, 9]);
  const graphScale = useTransform(scrollY, split, compact ? [1, 1, 0.88, 1, 1] : [1, 1, 0.93, 0.78, 0.68]);
  const graphOpacity = useTransform(scrollY, [0, 150, 570], compact ? [1, 1, 1] : [1, 1, 0.3]);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 735px)");
    const update = () => setCompact(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return (
    <div className="hero-grid">
      <motion.div className="hero-motion hero-motion-copy" style={{ x: copyX, rotate: copyRotation, opacity: copyOpacity }}>{copy}</motion.div>
      <motion.div className="hero-motion hero-motion-graph" style={{ x: graphX, y: graphY, rotate: graphRotation, scale: graphScale, opacity: graphOpacity }}>{graph}</motion.div>
    </div>
  );
}
