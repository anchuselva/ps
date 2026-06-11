import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

export default function ProjectGallery({ photos }) {
  const [active, setActive] = useState(null);
  return (
    <section className="grow-section">
      <header><p>Event Evidence</p><h2>Grow Green Event Gallery</h2></header>
      <div className="grow-gallery">
        {photos.map((photo, index) => (
          <motion.figure key={photo.src} initial={{ opacity: 0, y: 28, scale: .96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ delay: index * .07, duration: .65 }} whileHover={{ y: -7, rotate: index % 2 ? 1 : -1 }} onClick={() => setActive(photo)}>
            <div style={{ backgroundImage: `url(${photo.src})` }} /><figcaption>{photo.caption}</figcaption>
          </motion.figure>
        ))}
      </div>
      <AnimatePresence>{active ? (
        <motion.div className="grow-lightbox no-print" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button type="button" onClick={() => setActive(null)}><X /></button>
          <motion.figure initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .94 }} transition={{ duration: .4, ease: [0.22, 1, 0.36, 1] }}>
            <img src={active.src} alt={active.caption} /><figcaption>{active.caption}</figcaption>
          </motion.figure>
        </motion.div>
      ) : null}</AnimatePresence>
    </section>
  );
}
