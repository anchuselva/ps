import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Leaf, Menu, X } from "lucide-react";

const links = [
  ["home", "Home"],
  ["journey", "Weekly Journey"],
  ["grow-green", "Grow Green"],
  ["evidence", "Evidence"],
  ["report", "Report"],
  ["contact", "Contact"]
];

export default function Navbar({ activePage, onNavigate }) {
  const [open, setOpen] = useState(false);

  const go = (page) => {
    setOpen(false);
    onNavigate(page);
  };

  return (
    <motion.header
      className="modern-nav no-print"
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <button className="modern-brand" type="button" onClick={() => go("home")}>
        <span><BookOpen size={18} /></span>
        <strong>Professional Skills Journal</strong>
      </button>
      <nav className="desktop-nav">
        {links.map(([page, label]) => (
          <button
            key={page}
            type="button"
            className={activePage === page ? "active" : ""}
            onClick={() => go(page)}
          >
            {page === "grow-green" ? <Leaf size={14} /> : null}
            {label}
          </button>
        ))}
      </nav>
      <button className="menu-toggle" type="button" onClick={() => setOpen((value) => !value)} aria-label="Toggle navigation">
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      <AnimatePresence>
        {open ? (
          <motion.nav
            className="mobile-nav"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
          >
            {links.map(([page, label]) => (
              <button key={page} type="button" onClick={() => go(page)}>{label}</button>
            ))}
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
