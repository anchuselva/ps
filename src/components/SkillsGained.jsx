import React from "react";
import { motion } from "framer-motion";
import SectionIntro from "./SectionIntro.jsx";

const values = [94, 91, 88, 92, 89, 90, 93, 91, 89, 92, 93, 94];

export default function SkillsGained({ skills }) {
  return (
    <section id="skills" className="lux-section skills-section">
      <div className="container">
        <SectionIntro
          eyebrow="Skills Growth Dashboard"
          title="Capability built through reflection and practice."
          text="A living view of the professional skills developed across weekly sessions, evidence, and group work."
        />
        <div className="skills-dashboard">
          {skills.map((skill, index) => (
            <motion.article key={skill} initial={{ opacity: 0, y: 24, scale: .97 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} whileHover={{ y: -6 }} viewport={{ once: true }} transition={{ delay: index * 0.05, duration: .58 }}>
              <div><span>{String(index + 1).padStart(2, "0")}</span><strong>{values[index] || 90}%</strong></div>
              <h3>{skill}</h3>
              <div className="skill-meter"><motion.i initial={{ width: 0 }} whileInView={{ width: `${values[index] || 90}%` }} viewport={{ once: true }} transition={{ duration: 1, delay: index * 0.04 }} /></div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
