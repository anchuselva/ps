import React from "react";
import { motion } from "framer-motion";
import { Camera, Leaf, Users } from "lucide-react";

export default function ProjectHero({ project }) {
  return (
    <section className="grow-hero">
      <motion.div initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }}>
        <p className="grow-label">{project.type}</p>
        <h1>{project.title}</h1>
        <h2>{project.tagline}</h2>
        <p>{project.subtitle}</p>
        <div className="grow-callouts">
          <span><Leaf size={17} /> 50 Plants Adopted</span>
          <span><Users size={17} /> 4 Groups Collaborated</span>
          <span><Camera size={17} /> Photo Booth + #GrowGreen</span>
        </div>
      </motion.div>
      <div className="grow-hero-visual">
        <div style={{ backgroundImage: `url(${project.galleryPhotos[0].src})` }} />
        <span>50/50 adopted</span>
      </div>
    </section>
  );
}
