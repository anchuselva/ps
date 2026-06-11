import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ClipboardList, Printer, Sparkles } from "lucide-react";
import { MagneticButton } from "./PremiumMotion.jsx";

export default function HeroJournalCover({ profile, onNavigate }) {
  return (
    <section id="home" className="hero-cover cinematic-hero title-led-hero">
      <div className="hero-beam" />
      <motion.div className="hero-orbit orbit-one" animate={{ rotate: 360 }} transition={{ duration: 28, repeat: Infinity, ease: "linear" }} />
      <motion.div className="hero-orbit orbit-two" animate={{ rotate: -360 }} transition={{ duration: 36, repeat: Infinity, ease: "linear" }} />
      <div className="hero-layout">
        <motion.div
          className="cover-content"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.35, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.p className="hero-kicker" initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.05, duration: .55 }}><Sparkles size={15} /> {profile.moduleLabel}</motion.p>
          <h1 className="bold-hero-title">
            <motion.span
              className="bold-title-line"
              initial={{ opacity: 0, y: 100, scale: 0.48, rotateX: 32, filter: "blur(18px)" }}
              animate={{ opacity: [0, 1, 1, 1], y: [100, -18, 7, 0], scale: [0.48, 1.07, 0.985, 1], rotateX: [32, -4, 1, 0], filter: ["blur(18px)", "blur(0px)", "blur(0px)", "blur(0px)"] }}
              transition={{ delay: 1.45, duration: 1.35, times: [0, .58, .82, 1], ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="bold-title-my">My</span>
              <span className="bold-title-professional">Professional</span>
              <span className="bold-title-skills">Skills</span>
            </motion.span>
            <motion.em initial={{ opacity: 0, x: -70, filter: "blur(10px)" }} animate={{ opacity: 1, x: 0, filter: "blur(0px)" }} transition={{ delay: 2.25, duration: .8, ease: [0.22, 1, 0.36, 1] }}>Journey</motion.em>
          </h1>
          <motion.p className="cover-subtitle" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.45, duration: .7 }}>
            An interactive portfolio of employability, reflection, growth, evidence, and professional development.
          </motion.p>
          <motion.div className="cover-actions no-print" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.62, duration: .65 }}>
            <MagneticButton className="neon-button" onClick={() => onNavigate("journey")}>Explore Journey <ArrowDownRight size={18} /></MagneticButton>
            <MagneticButton className="planner-board-cta" onClick={() => document.getElementById("learning-board")?.scrollIntoView({ behavior: "smooth" })}><ClipboardList size={18} /> Open Learning Board</MagneticButton>
            <MagneticButton className="icon-glass-button" onClick={() => window.print()} ariaLabel="Print portfolio report"><Printer size={18} /></MagneticButton>
          </motion.div>
          <div className="hero-meta">
            <span>{profile.name}</span><span>{profile.studentId}</span><span>{profile.university}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
