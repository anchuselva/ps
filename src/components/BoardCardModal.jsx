import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

export default function BoardCardModal({ card, onClose }) {
  return (
    <AnimatePresence>
      {card ? (
        <motion.div
          className="board-modal-backdrop no-print"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.article
            className="board-modal journal-modal"
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 18 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            <button className="modal-close" type="button" aria-label="Close card details" onClick={onClose}>
              <X size={20} />
            </button>
            <div className="board-modal-hero">
              <p className="small-label">{card.week} | {card.category}</p>
              <h2>{card.title}</h2>
              <span>{card.date}</span>
            </div>
            {card.image ? (
              <div className="board-modal-image" style={{ backgroundImage: `url(${card.image})` }} />
            ) : null}
            <div className="board-modal-grid">
              <section>
                <h3>Full Description</h3>
                <p>{card.description}</p>
              </section>
              <section>
                <h3>What I Learned</h3>
                <ul>{card.whatILearned.map((item) => <li key={item}>{item}</li>)}</ul>
              </section>
              <section>
                <h3>Activity Completed</h3>
                <p>{card.activity}</p>
              </section>
              <section>
                <h3>Negative Point / Difficulty</h3>
                <p>{card.negativePoint}</p>
              </section>
              <section>
                <h3>Improvement Plan</h3>
                <p>{card.improvementPlan}</p>
              </section>
              <section>
                <h3>Related Skills</h3>
                <div className="modal-skill-row">
                  {card.skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </section>
            </div>
          </motion.article>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
