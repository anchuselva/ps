import React from "react";
import { motion } from "framer-motion";
import { Briefcase, MessageSquare, Users, Sparkles } from "lucide-react";
import SectionIntro from "./SectionIntro.jsx";

const items = [
  ["Employability", "CV, interviews, workplace identity, and professional readiness.", Briefcase],
  ["Communication", "Clear speaking, active listening, writing, and presentation.", MessageSquare],
  ["Teamwork", "Collaboration, leadership, decision-making, and responsibility.", Users],
  ["Reflection", "Evidence, portfolio writing, self-awareness, and growth.", Sparkles]
];

export default function ModuleOverview() {
  return (
    <section id="module" className="lux-section module-overview">
      <div className="container">
        <SectionIntro
          eyebrow="Module Overview"
          title="Professional skills for real workplace environments."
          text="The module develops employability, communication, leadership, teamwork, interview, portfolio, research, etiquette, and workplace skills through practical activities."
        />
        <div className="overview-grid">
          {items.map(([title, text, Icon], index) => (
            <motion.article
              className="overview-card"
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
            >
              <Icon />
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
