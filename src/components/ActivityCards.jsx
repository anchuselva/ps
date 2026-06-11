import React from "react";
import { motion } from "framer-motion";

export default function ActivityCards({ activities }) {
  return (
    <div className="activity-grid">
      {activities.map((activity, index) => (
        <motion.article
          className="activity-card"
          key={activity.title}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.07 }}
        >
          <span>{String(index + 1).padStart(2, "0")}</span>
          <h4>{activity.title}</h4>
          <p>{activity.description}</p>
        </motion.article>
      ))}
    </div>
  );
}
