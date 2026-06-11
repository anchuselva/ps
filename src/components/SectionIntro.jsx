import React from "react";
import { motion } from "framer-motion";

export default function SectionIntro({ eyebrow, title, text }) {
  return (
    <motion.div
      className="section-intro"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7 }}
    >
      <p className="small-label">{eyebrow}</p>
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
    </motion.div>
  );
}
