import React from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowDownRight, BookOpen, ClipboardList, Printer, Sparkles } from "lucide-react";
import { MagneticButton } from "./PremiumMotion.jsx";

export default function HeroJournalCover({ profile, onNavigate }) {
  const x = useSpring(useMotionValue(0), { stiffness: 80, damping: 20 });
  const y = useSpring(useMotionValue(0), { stiffness: 80, damping: 20 });
  const move = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - bounds.left - bounds.width / 2) * 0.035);
    y.set((event.clientY - bounds.top - bounds.height / 2) * 0.035);
  };

  return (
    <section id="home" className="hero-cover cinematic-hero" onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0); }}>
      <div className="hero-beam" />
      <motion.div className="hero-orbit orbit-one" animate={{ rotate: 360 }} transition={{ duration: 28, repeat: Infinity, ease: "linear" }} />
      <motion.div className="hero-orbit orbit-two" animate={{ rotate: -360 }} transition={{ duration: 36, repeat: Infinity, ease: "linear" }} />
      <div className="hero-layout">
        <motion.div
          className="cover-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <p className="hero-kicker"><Sparkles size={15} /> {profile.moduleLabel}</p>
          <h1><motion.span initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25, duration: .8 }}>My Professional Skills</motion.span> <motion.em initial={{ opacity: 0, y: 38 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .42, duration: .85 }}>Journey</motion.em></h1>
          <motion.p className="cover-subtitle" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .68, duration: .7 }}>
            An interactive portfolio of employability, reflection, growth, evidence, and professional development.
          </motion.p>
          <motion.div className="cover-actions no-print" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .86, duration: .65 }}>
            <MagneticButton className="neon-button" onClick={() => onNavigate("journey")}>Explore Journey <ArrowDownRight size={18} /></MagneticButton>
            <MagneticButton className="planner-board-cta" onClick={() => document.getElementById("learning-board")?.scrollIntoView({ behavior: "smooth" })}><ClipboardList size={18} /> Open Learning Board</MagneticButton>
            <MagneticButton className="icon-glass-button" onClick={() => window.print()} ariaLabel="Print portfolio report"><Printer size={18} /></MagneticButton>
          </motion.div>
          <div className="hero-meta">
            <span>{profile.name}</span><span>{profile.studentId}</span><span>{profile.university}</span>
          </div>
        </motion.div>
        <motion.div className="hero-visual" aria-hidden="true" style={{ x, y }}>
          <motion.div className="floating-journal" animate={{ y: [0, -18, 0], rotateY: [-8, 8, -8], rotateX: [3, -3, 3] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
            <BookOpen size={54} />
            <strong>Professional<br />Skills</strong>
            <small>Interactive Journal</small>
          </motion.div>
          <motion.span className="floating-chip chip-one" animate={{ y: [0, -12, 0] }} transition={{ duration: 4, repeat: Infinity }}>Communication</motion.span>
          <motion.span className="floating-chip chip-two" animate={{ y: [0, 14, 0] }} transition={{ duration: 5, repeat: Infinity }}>Leadership</motion.span>
          <motion.span className="floating-chip chip-three" animate={{ y: [0, -10, 0] }} transition={{ duration: 4.5, repeat: Infinity }}>Reflection</motion.span>
        </motion.div>
      </div>
    </section>
  );
}
