import React from "react";
import { motion } from "framer-motion";
import BoardCard from "./BoardCard.jsx";

export default function BoardColumn({ column, index, onAdd, onOpen, onEdit, onDelete }) {
  return (
    <motion.section
      className="board-column"
      initial={{ opacity: 0, x: 28 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.06, duration: 0.42, ease: "easeOut" }}
    >
      <div className="board-card-stack">
        {column.cards.length ? (
          column.cards.map((card) => (
            <BoardCard
              key={card.id}
              card={card}
              onOpen={onOpen}
              onEdit={onEdit}
              onDelete={(cardId) => onDelete(column.id, cardId)}
            />
          ))
        ) : (
          <div className="board-empty">No cards match this filter.</div>
        )}
      </div>
    </motion.section>
  );
}
