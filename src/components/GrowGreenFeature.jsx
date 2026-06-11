import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Hash, Leaf, Sprout, Users } from "lucide-react";
import { MagneticButton } from "./PremiumMotion.jsx";

export default function GrowGreenFeature({ project, onNavigate }) {
  const stats = [
    [Users, "4", "Groups"],
    [Sprout, "50", "Plants"],
    [Leaf, "50", "Adopted"],
    [Hash, "GrowGreen", "Campaign"]
  ];

  return (
    <section className="grow-feature lux-section">
      <div className="container grow-feature-grid">
        <motion.div initial={{ opacity: 0, x: -35 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <p className="small-label">Featured Group Project</p>
          <h2>Grow Green</h2>
          <h3>Get a Free Snake Plant and Breathe Better</h3>
          <p>{project.subtitle}</p>
          <div className="grow-feature-stats">
            {stats.map(([Icon, value, label]) => <span key={label}><Icon size={18} /><strong>{value}</strong><small>{label}</small></span>)}
          </div>
          <MagneticButton className="neon-button" onClick={() => onNavigate("grow-green")}>
            Explore the Project <ArrowUpRight size={17} />
          </MagneticButton>
        </motion.div>
        <motion.button
          className="grow-feature-visual"
          type="button"
          onClick={() => onNavigate("grow-green")}
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.02 }}
          viewport={{ once: true }}
          style={{ backgroundImage: `url(${project.galleryPhotos[0].src})` }}
        >
          <span>50 / 50 plants adopted</span>
        </motion.button>
      </div>
    </section>
  );
}
