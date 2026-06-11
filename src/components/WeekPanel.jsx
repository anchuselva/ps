import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, FileText, Leaf, Sparkles } from "lucide-react";
import ProgressCircle from "./ProgressCircle.jsx";
import { MagneticButton } from "./PremiumMotion.jsx";

const getAccent = (week) => {
  if (week.id === "grow-green") return "green";
  const accents = {
    "week-1": "lavender",
    "week-2": "navy",
    "week-3": "burgundy",
    "week-4": "sage",
    "week-5": "ethics",
    "week-6": "teal",
    "week-7": "cool",
    "week-8": "cool",
    "week-9": "plum",
    "week-10": "wine",
    "week-11": "gold"
  };
  return accents[week.id] || "cool";
};

const getPreviewIcon = (week) => {
  if (week.id === "grow-green") return <Leaf size={25} />;
  if (week.status !== "Completed") return <Sparkles size={25} />;
  if (week.title.toLowerCase().includes("cv")) return <FileText size={25} />;
  return <BookOpen size={25} />;
};

export default function WeekPanel({ week, onOpen, active = false }) {
  const isComplete = week.status === "Completed" || week.id === "grow-green";
  const accent = getAccent(week);

  const handlePointerMove = (event) => {
    if (window.matchMedia("(hover: none)").matches) return;
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const rotateY = ((x / bounds.width) - .5) * 3.2;
    const rotateX = ((y / bounds.height) - .5) * -3.2;
    card.style.setProperty("--spot-x", `${x}px`);
    card.style.setProperty("--spot-y", `${y}px`);
    card.style.setProperty("--tilt-x", `${rotateX}deg`);
    card.style.setProperty("--tilt-y", `${rotateY}deg`);
  };

  const resetPointer = (event) => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <motion.article
      className={`week-panel cinematic-week-card accent-${accent} ${isComplete ? "is-complete" : "is-coming-soon"} ${active ? "is-active" : ""}`}
      layout
      onMouseMove={handlePointerMove}
      onMouseLeave={resetPointer}
      transition={{ type: "spring", stiffness: 190, damping: 25 }}
    >
      <div className="week-card-spotlight" aria-hidden="true" />
      {active ? <div className="week-card-current"><Sparkles size={13} /> Current Chapter</div> : null}
      <div className="panel-number" aria-hidden="true">{week.weekNumber}</div>
      <div className="week-card-glass">
        <div className="week-card-topline">
          <p>{week.status}</p>
          <span>Chapter {week.weekNumber}</span>
        </div>
        <div className="panel-image">
          <div className="panel-preview-icon">{getPreviewIcon(week)}</div>
          <span>Professional Skills Journal</span>
          <i />
        </div>
        <div className="panel-content">
          <h3>{week.title}</h3>
          <span>{week.preview}</span>
        </div>
        <div className="panel-footer">
          <ProgressCircle value={week.progress} label="Learned" />
          <MagneticButton onClick={() => onOpen(week)}>
            Open Journal Entry <ArrowUpRight size={17} />
          </MagneticButton>
        </div>
        <div className="panel-notes">
          <small>{week.theme}</small>
        </div>
      </div>
    </motion.article>
  );
}
