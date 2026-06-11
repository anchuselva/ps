import React from "react";
import { motion } from "framer-motion";

export default function AnimatedBackground() {
  return (
    <div className="animated-background no-print" aria-hidden="true">
      <motion.span className="glow glow-cyan" animate={{ x: [0, 70, -20, 0], y: [0, 35, 80, 0] }} transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }} />
      <motion.span className="glow glow-purple" animate={{ x: [0, -80, 30, 0], y: [0, 60, -30, 0] }} transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }} />
      <motion.span className="glow glow-green" animate={{ x: [0, 50, -60, 0], y: [0, -40, 30, 0] }} transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }} />
      <div className="background-grid" />
    </div>
  );
}
