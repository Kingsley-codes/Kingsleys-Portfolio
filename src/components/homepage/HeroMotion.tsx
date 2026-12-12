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
  const graphX = useTransform(scrollY, split, compact
    ? ["0vw", "0vw", "9vw", "38vw", "115vw"]
    : ["0px", "0px", "84px", "158px", "225px"]);
  const graphY = useTransform(scrollY, split, compact ? [0, 0, -24, -46, -68] : [0, 0, 47, 74, 95]);
  const graphRotation = useTransform(scrollY, split, compact ? [0, 0, 5, 8, 10] : [0, 0, 4, 7, 9]);
  const graphScale = useTransform(scrollY, split, compact ? [1, 1, 0.88, 0.79, 0.72] : [1, 1, 0.93, 0.78, 0.68]);
  const graphOpacity = useTransform(scrollY, [0, 150, compact ? 580 : 570], [1, 1, compact ? 0.55 : 0.3]);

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
