import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Camera, Hash, Leaf, MapPin, Sprout, Users } from "lucide-react";

export default function ProjectStats({ project }) {
  const stats = [
    [Users, project.totalGroups, "Groups Collaborated"],
    [Sprout, project.totalPlants, "Plants Prepared"],
    [Leaf, project.totalPlants, "Plants Adopted"],
    [MapPin, "Hall 403", project.location],
    [Camera, "Photo Booth", "Interactive Engagement"],
    [Hash, project.hashtag, "Social Media Campaign"]
  ];
  return (
    <div className="grow-stats">
      {stats.map(([Icon, value, label]) => (
        <motion.article key={label} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ y: -5 }} viewport={{ once: true }}>
          <Icon size={21} />
          <strong><CountUp value={value} /></strong>
          <span>{label}</span>
        </motion.article>
      ))}
    </div>
  );
}

function CountUp({ value }) {
  const numeric = Number(value);
  const ref = useRef(null);
  const visible = useInView(ref, { once: true });
  const [display, setDisplay] = useState(Number.isFinite(numeric) ? 0 : value);

  useEffect(() => {
    if (!visible || !Number.isFinite(numeric)) return undefined;
    let frame;
    const started = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - started) / 900, 1);
      setDisplay(Math.round(numeric * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible, numeric]);

  return <span ref={ref}>{display}</span>;
}
