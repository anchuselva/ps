import React from "react";
import { motion } from "framer-motion";

export default function SkillsBadges({ skills }) {
  return (
    <div className="skill-badges">
      {skills.map((skill, index) => (
        <motion.span
          key={skill}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.04 }}
        >
          {skill}
        </motion.span>
      ))}
    </div>
  );
}
