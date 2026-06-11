import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import BoardColumn from "./BoardColumn.jsx";
import BoardCardModal from "./BoardCardModal.jsx";
import { boardCategories, learningBoardWithGrowGreen as learningBoardData } from "../data/learningBoardData.js";
import { assetUrl } from "../utils/assetUrl.js";

const STORAGE_KEY = "professional-skills-learning-board";

const emptyCard = (columnId) => ({
  id: `card-${Date.now()}`,
  columnId,
  week: "Week ",
  title: "",
  category: "Learning",
  date: "Add date here",
  tag: "Reflection",
  preview: "",
  description: "",
  whatILearned: [],
  activity: "",
  negativePoint: "",
  improvementPlan: "",
  skills: [],
  image: ""
});

function normalizeCard(card) {
  return {
    ...card,
    image: assetUrl(card.image),
    whatILearned: Array.isArray(card.whatILearned) ? card.whatILearned : String(card.whatILearned || "").split("\n").filter(Boolean),
    skills: Array.isArray(card.skills) ? card.skills : String(card.skills || "").split(",").map((skill) => skill.trim()).filter(Boolean)
  };
}

export default function LearningBoard() {
  const [columns, setColumns] = useState(() => {
    if (typeof window === "undefined") return learningBoardData;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return learningBoardData;
    try {
      return JSON.parse(saved).map((column) => ({
        ...column,
        cards: column.cards.map(normalizeCard)
      }));
    } catch {
      return learningBoardData;
    }
  });
  const [selectedCard, setSelectedCard] = useState(null);
  const [editingCard, setEditingCard] = useState(null);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(columns));
  }, [columns]);

  const boardSummary = useMemo(() => {
    const totalCards = columns.reduce((sum, column) => sum + column.cards.length, 0);
    return `${totalCards} cards across ${columns.length} journal columns`;
  }, [columns]);

  const handleSaveCard = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const columnId = formData.get("columnId");
    const nextCard = normalizeCard({
      id: formData.get("id") || `card-${Date.now()}`,
      week: formData.get("week"),
      title: formData.get("title"),
      category: formData.get("category"),
      date: formData.get("date"),
      tag: formData.get("tag"),
      preview: formData.get("preview"),
      description: formData.get("description"),
      whatILearned: String(formData.get("whatILearned") || "").split("\n").map((item) => item.trim()).filter(Boolean),
      activity: formData.get("activity"),
      negativePoint: formData.get("negativePoint"),
      improvementPlan: formData.get("improvementPlan"),
      skills: String(formData.get("skills") || "").split(",").map((skill) => skill.trim()).filter(Boolean),
      image: formData.get("image")
    });

    setColumns((current) =>
      current.map((column) => {
        const withoutCard = column.cards.filter((card) => card.id !== nextCard.id);
        if (column.id !== columnId) return { ...column, cards: withoutCard };
        return { ...column, cards: [...withoutCard, nextCard] };
      })
    );
    setEditingCard(null);
  };

  const handleDelete = (columnId, cardId) => {
    if (!window.confirm("Delete this board card?")) return;
    setColumns((current) =>
      current.map((column) =>
        column.id === columnId
          ? { ...column, cards: column.cards.filter((card) => card.id !== cardId) }
          : column
      )
    );
  };

  const resetBoard = () => {
    if (!window.confirm("Reset the learning board to the sample data?")) return;
    setColumns(learningBoardData);
  };

  return (
    <section id="learning-board" className="lux-section learning-board-section">
      <div className="container">
        <motion.div
          className="board-intro"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <p className="small-label">Main Dashboard</p>
          <h2>Professional Skills Learning Board</h2>
          <p>
            A living journal board where I track what I learned, activities I completed,
            evidence I collected, weaknesses I identified, and improvements I planned.
          </p>
        </motion.div>

        <div className="trello-board-shell">
          <div className="learning-board" aria-label="Professional Skills Trello style board">
            {columns.map((column, index) => (
              <BoardColumn
                key={column.id}
                column={column}
                index={index}
                onAdd={(columnId) => setEditingCard(emptyCard(columnId))}
                onOpen={setSelectedCard}
                onEdit={(card) => setEditingCard({ ...card, columnId: column.id })}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </div>

        <BoardCardModal card={selectedCard} onClose={() => setSelectedCard(null)} />
        <BoardFormModal
          card={editingCard}
          columns={columns}
          onClose={() => setEditingCard(null)}
          onSubmit={handleSaveCard}
        />
      </div>
    </section>
  );
}

function BoardFormModal({ card, columns, onClose, onSubmit }) {
  return (
    <AnimatePresence>
      {card ? (
        <motion.div className="board-modal-backdrop no-print" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.form
            className="board-modal board-form-modal"
            onSubmit={onSubmit}
            initial={{ opacity: 0, scale: 0.94, y: 22 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
          >
            <button className="modal-close" type="button" aria-label="Close form" onClick={onClose}>
              <X size={20} />
            </button>
            <h2>{card.title ? "Edit Board Card" : "Add New Board Card"}</h2>
            <input type="hidden" name="id" defaultValue={card.id} />
            <div className="board-form-grid">
              <label>Column
                <select name="columnId" defaultValue={card.columnId}>
                  {columns.map((column) => <option key={column.id} value={column.id}>{column.title}</option>)}
                </select>
              </label>
              <label>Category
                <select name="category" defaultValue={card.category}>
                  {boardCategories.filter((item) => item !== "All").map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label>Title<input name="title" defaultValue={card.title} required /></label>
              <label>Week<input name="week" defaultValue={card.week} required /></label>
              <label>Date<input name="date" defaultValue={card.date} /></label>
              <label>Tag<input name="tag" defaultValue={card.tag} /></label>
              <label className="wide">Preview<textarea name="preview" defaultValue={card.preview} rows="2" /></label>
              <label className="wide">Description<textarea name="description" defaultValue={card.description} rows="3" /></label>
              <label className="wide">What I learned<textarea name="whatILearned" defaultValue={(card.whatILearned || []).join("\n")} rows="4" /></label>
              <label className="wide">Activity<textarea name="activity" defaultValue={card.activity} rows="2" /></label>
              <label className="wide">Negative point<textarea name="negativePoint" defaultValue={card.negativePoint} rows="2" /></label>
              <label className="wide">Improvement plan<textarea name="improvementPlan" defaultValue={card.improvementPlan} rows="2" /></label>
              <label className="wide">Skills, comma separated<input name="skills" defaultValue={(card.skills || []).join(", ")} /></label>
              <label className="wide">Image path<input name="image" defaultValue={card.image} placeholder="/assets/week1/photo1.jpg" /></label>
            </div>
            <div className="form-actions">
              <button className="lux-button ghost dark-button" type="button" onClick={onClose}>Cancel</button>
              <button className="lux-button primary" type="submit">Save Card</button>
            </div>
          </motion.form>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
