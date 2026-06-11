import React from "react";
import { motion } from "framer-motion";
import SectionIntro from "./SectionIntro.jsx";

export default function AboutMe({ profile }) {
  return (
    <section id="about" className="lux-section about-spread">
      <div className="container editorial-grid">
        <SectionIntro
          eyebrow="About Me"
          title="A personal record of professional growth."
          text="This portfolio presents my learning journey through practical employability activities, reflection, evidence, and workplace readiness development."
        />
        <motion.div
          className="profile-ledger"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Info label="Name" value={profile.name} />
          <Info label="Student ID" value={profile.studentId} />
          <Info label="Degree" value={profile.degree} />
          <Info label="University" value={profile.university} />
          <Info label="Career Goal" value={profile.careerGoal} />
        </motion.div>
      </div>
    </section>
  );
}

function Info({ label, value }) {
  return (
    <div className="ledger-row">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
