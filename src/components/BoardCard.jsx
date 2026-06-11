import React from "react";
import { motion } from "framer-motion";
import { CalendarDays, GripHorizontal, Image, Pencil, Trash2 } from "lucide-react";

export default function BoardCard({ card, onOpen, onEdit, onDelete }) {
  return (
    <motion.article
      className="board-card"
      layout
      whileHover={{ y: -6, rotate: -0.4 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      onClick={() => onOpen(card)}
    >
      <div className="trello-card-labels">
        <span className={`board-tag tag-${card.category.toLowerCase()}`}>{card.tag || card.category}</span>
        <GripHorizontal size={16} />
      </div>
      {card.image ? (
        <div className="board-card-thumb" style={{ backgroundImage: `url(${card.image})` }} />
      ) : null}
      <div className="board-card-top">
        <span>{card.week}</span>
        <span><CalendarDays size={13} /> {card.date}</span>
      </div>
      <h4>{card.title}</h4>
      <p>{card.preview}</p>
      <div className="board-card-footer">
        <span className="board-card-skill-count">
          <Image size={14} />
          {(card.skills || []).length} skills
        </span>
        <div className="board-card-actions">
          <button type="button" aria-label={`Edit ${card.title}`} onClick={(event) => {
            event.stopPropagation();
            onEdit(card);
          }}>
            <Pencil size={14} />
          </button>
          <button type="button" aria-label={`Delete ${card.title}`} onClick={(event) => {
            event.stopPropagation();
            onDelete(card.id);
          }}>
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
