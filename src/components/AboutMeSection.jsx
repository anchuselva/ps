import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, BookOpen, Printer, Sparkles } from "lucide-react";
import { MagneticButton } from "./PremiumMotion.jsx";
import { assetUrl } from "../utils/assetUrl.js";

const infoCards = [
  ["Field", "Software Engineering"],
  ["Portfolio Focus", "Professional Skills Development"],
  ["Strengths", "Creativity, Communication, Teamwork, Responsibility"],
  ["Goal", "To become a confident and skilled IT professional"]
];

const skills = [
  "Communication",
  "Teamwork",
  "UI/UX Interest",
  "Problem Solving",
  "Ethical Awareness",
  "Reflection",
  "Professional Growth",
  "Creativity"
];

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: .7, ease: [0.22, 1, 0.36, 1] } }
};

export default function AboutMeSection({ onNavigate }) {
  const [photoFailed, setPhotoFailed] = useState(false);

  const scrollTo = (id, fallback) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (fallback) onNavigate(fallback);
  };

  return (
    <section id="home-about" className="lux-section home-about-section">
      <div className="container">
        <motion.div
          className="home-about-layout"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: .18 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: .1 } } }}
        >
          <div className="home-about-copy">
            <motion.p className="small-label" variants={reveal}>About Me</motion.p>
            <motion.h2 variants={reveal}>Hi, I’m Anchuga Selvaratnam</motion.h2>
            <motion.h3 variants={reveal}>Software Engineering Student | Future IT Professional | Reflective Learner</motion.h3>
            <motion.p variants={reveal}>
              I am Anchuga Selvaratnam, a Software Engineering student who is passionate about learning,
              technology, creativity, and professional growth. This Professional Skills Portfolio represents
              my journey of developing employability skills, communication skills, teamwork, confidence,
              ethical awareness, and workplace readiness. Through each weekly activity, reflection, and project,
              I have improved the way I present myself, communicate with others, solve problems, and prepare for
              my future career.
            </motion.p>
            <motion.p variants={reveal}>
              As a future IT professional, I believe technical knowledge alone is not enough. Professional
              skills such as communication, responsibility, emotional intelligence, negotiation, grooming,
              etiquette, and ethical decision-making are also important for success in the workplace. This
              portfolio shows my learning progress, evidence, reflections, strengths, weaknesses, and action
              plans throughout the module.
            </motion.p>

            <motion.div className="home-about-skills" variants={reveal}>
              {skills.map((skill, index) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * .05, duration: .4 }}
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>

            <motion.div className="home-about-actions no-print" variants={reveal}>
              <MagneticButton onClick={() => scrollTo("journey", "journey")}>
                View My Learning Journey <ArrowDownRight size={17} />
              </MagneticButton>
              <MagneticButton className="about-secondary-button" onClick={() => scrollTo("learning-board")}>
                Explore Learning Board <BookOpen size={17} />
              </MagneticButton>
              <MagneticButton className="about-secondary-button" onClick={() => scrollTo("report", "report")}>
                Download / Print Report <Printer size={17} />
              </MagneticButton>
            </motion.div>
          </div>

          <motion.aside className="home-about-profile" variants={reveal}>
            <motion.div
              className="home-about-photo-frame"
              animate={{ y: [0, -9, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="profile-sparkle sparkle-a"><Sparkles size={18} /></span>
              <span className="profile-sparkle sparkle-b"><Sparkles size={13} /></span>
              <div className="home-about-photo">
                {!photoFailed ? (
                  <img
                    src={assetUrl("/assets/profile/anchuga.jpg")}
                    alt="Portrait of Anchuga Selvaratnam"
                    onError={() => setPhotoFailed(true)}
                  />
                ) : (
                  <strong>AS</strong>
                )}
              </div>
              <div className="home-about-photo-caption">
                <span>Anchuga Selvaratnam</span>
                <small>Software Engineering Student</small>
              </div>
            </motion.div>

            <div className="home-about-info-grid">
              {infoCards.map(([label, value], index) => (
                <motion.article
                  key={label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: .15 + index * .08, duration: .5 }}
                >
                  <span>{label}</span>
                  <strong>{value}</strong>
                </motion.article>
              ))}
            </div>

            <motion.blockquote variants={reveal}>
              “Every skill I learn today builds the professional I am becoming tomorrow.”
            </motion.blockquote>
          </motion.aside>
        </motion.div>
      </div>
    </section>
  );
}
