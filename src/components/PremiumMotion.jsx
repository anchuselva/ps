import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export function PageLoader() {
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), reduceMotion ? 150 : 1650);
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div className="premium-loader no-print" exit={{ opacity: 0 }} transition={{ duration: 0.45 }}>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            Professional Skills Journal
          </motion.p>
          <span><motion.i initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }} /></span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function CursorGlow() {
  const [position, setPosition] = useState({ x: -200, y: -200 });

  useEffect(() => {
    const move = (event) => setPosition({ x: event.clientX, y: event.clientY });
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return <motion.div className="cursor-glow no-print" animate={{ x: position.x - 150, y: position.y - 150 }} transition={{ type: "spring", stiffness: 110, damping: 24, mass: 0.2 }} />;
}

export function MagneticButton({ className = "", children, onClick, type = "button", ariaLabel }) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const reduceMotion = useReducedMotion();

  const move = (event) => {
    if (reduceMotion) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    setOffset({
      x: (event.clientX - bounds.left - bounds.width / 2) * 0.12,
      y: (event.clientY - bounds.top - bounds.height / 2) * 0.12
    });
  };

  return (
    <motion.button
      className={`magnetic-button ${className}`}
      type={type}
      aria-label={ariaLabel}
      onClick={onClick}
      onPointerMove={move}
      onPointerLeave={() => setOffset({ x: 0, y: 0 })}
      animate={offset}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
    >
      {children}
    </motion.button>
  );
}
