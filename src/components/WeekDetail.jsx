import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import ActivityCards from "./ActivityCards.jsx";
import LecturePhotoCarousel from "./LecturePhotoCarousel.jsx";
import ProgressCircle from "./ProgressCircle.jsx";
import SkillsBadges from "./SkillsBadges.jsx";

export default function WeekDetail({ week, onClose, embedded = false }) {
  const content = week ? (
    <motion.article
      className={`week-detail-spread ${week.id === "week-2" ? "emotion-spread" : ""}`}
      initial={{ opacity: 0, y: 80, scale: 0.96, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
      exit={{ opacity: 0, y: 70, scale: 0.96 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      <button className="close-detail no-print" type="button" onClick={onClose} aria-label="Close">
        <X />
      </button>
      {week.emotions ? (
        <div className="emotion-bubbles no-print" aria-hidden="true">
          {week.emotions.slice(0, 5).map(([emoji], index) => (
            <motion.span
              key={`${emoji}-${index}`}
              animate={{ y: [0, -12, 0], opacity: [0.4, 0.85, 0.4] }}
              transition={{ duration: 4 + index, repeat: Infinity, ease: "easeInOut" }}
            >
              {emoji}
            </motion.span>
          ))}
        </div>
      ) : null}
      <div className="detail-left">
        <p className="small-label">Week {week.weekNumber}</p>
        <h2>{week.title}</h2>
        <h3>{week.theme}</h3>
        <ProgressCircle value={week.progress} label={week.progressLabel || "Progress"} />
        <p>{week.intro}</p>
        {week.emotions ? (
          <section className="mood-compass">
            <h3>Mood Compass</h3>
            <div>
              {week.emotions.map(([emoji, label], index) => (
                <motion.span
                  key={label}
                  whileHover={{ y: -4, scale: 1.04 }}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04 }}
                >
                  <strong>{emoji}</strong>
                  {label}
                </motion.span>
              ))}
            </div>
          </section>
        ) : null}
        {week.emojiGallery ? (
          <section className="emoji-mood-gallery no-print">
            <h3>Emotion Expressions</h3>
            <div>
              {week.emojiGallery.map((emoji, index) => (
                <motion.span
                  key={`${emoji}-${index}`}
                  initial={{ opacity: 0, scale: 0.72, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  whileHover={{ scale: 1.16, y: -6, rotate: index % 2 ? 4 : -4 }}
                  transition={{
                    delay: index * 0.025,
                    duration: 0.45,
                    repeat: Infinity,
                    repeatType: "mirror",
                    repeatDelay: 4 + (index % 5)
                  }}
                >
                  {emoji}
                </motion.span>
              ))}
            </div>
          </section>
        ) : null}
        <div className="detail-carousel">
          <h3>Lecture Memories</h3>
          <LecturePhotoCarousel photos={week.photos} />
        </div>
      </div>
      <div className="detail-right">
        {week.learningOutcomes ? (
          <JournalBlock title="Learning Outcomes">
            <div className="learning-outcomes">
              {week.learningOutcomes.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </JournalBlock>
        ) : null}
        <JournalBlock title="What I Learned">
          <div className="learned-notes">
            {week.learned.map((item) => (
              <motion.p
                key={item}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
              >
                {item}
              </motion.p>
            ))}
          </div>
        </JournalBlock>
        {week.dos?.length || week.donts?.length ? (
          <JournalBlock title="Dining Do's and Don'ts">
            <div className="dining-guidance-grid compact">
              <article className="dining-dos"><h3>Do</h3>{week.dos?.map((item) => <p key={item}>{item}</p>)}</article>
              <article className="dining-donts"><h3>Don't</h3>{week.donts?.map((item) => <p key={item}>{item}</p>)}</article>
            </div>
          </JournalBlock>
        ) : null}
        {week.concepts ? (
          <JournalBlock title="Key Concepts Covered">
            <div className="concept-grid">
              {week.concepts.map((concept, index) => (
                <motion.article
                  className="concept-card"
                  key={concept.title}
                  whileHover={{ y: -5 }}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.035 }}
                >
                  <span>{concept.emoji}</span>
                  <h4>{concept.title}</h4>
                  <p>{concept.description}</p>
                </motion.article>
              ))}
            </div>
          </JournalBlock>
        ) : null}
        {week.pillars ? (
          <JournalBlock title="My Emotional Intelligence Map">
            <div className="pillar-grid">
              {week.pillars.map(([emoji, title, description, value]) => (
                <article className="pillar-card" key={title}>
                  <span>{emoji}</span>
                  <h4>{title}</h4>
                  <p>{description}</p>
                  <div className="mini-progress">
                    <i style={{ width: `${value}%` }} />
                  </div>
                  <strong>{value}%</strong>
                </article>
              ))}
            </div>
          </JournalBlock>
        ) : null}
        <JournalBlock title="Skills Developed">
          <SkillsBadges skills={week.skills} />
        </JournalBlock>
        <JournalBlock title="Activities Completed">
          <ActivityCards activities={week.activities} />
        </JournalBlock>
        <JournalBlock title="Evidence">
          <div className="mini-evidence">
            {week.evidence.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </JournalBlock>
        <JournalBlock title="Personal Reflection">
          <div className="reflection-script">
            {week.reflection.split("\n\n").map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </JournalBlock>
      </div>
    </motion.article>
  ) : null;

  if (embedded) {
    return content;
  }

  return (
    <AnimatePresence>
      {week ? (
        <motion.div
          className="week-detail-overlay no-print"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {content}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function JournalBlock({ title, children }) {
  return (
    <section className="journal-block">
      <h3>{title}</h3>
      {children}
    </section>
  );
}
