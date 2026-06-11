import React from "react";
import { motion } from "framer-motion";
import { FileCheck2 } from "lucide-react";
import SectionIntro from "./SectionIntro.jsx";

export default function EvidenceGallery({ evidence }) {
  return (
    <section id="evidence" className="lux-section evidence-section">
      <div className="container">
        <SectionIntro
          eyebrow="Evidence Gallery"
          title="Scrapbook evidence prepared for viva discussion."
          text="Each item can later be linked to a document, screenshot, or uploaded image."
        />
        <div className="evidence-grid">
          {evidence.map((item, index) => (
            <motion.article
              className="evidence-card"
              key={item}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ y: -8 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.055, duration: .62, ease: [0.22, 1, 0.36, 1] }}
            >
              <FileCheck2 />
              <h3>{item}</h3>
              <p>Evidence placeholder</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
