import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import WeekPanel from "./WeekPanel.jsx";

export default function WeeklyJourney({ weeks, project, onOpen, onNavigate }) {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const journeyItems = useMemo(() => project
    ? [
        ...weeks,
        {
          id: project.id,
          weekNumber: "SP",
          title: project.shortTitle,
          status: project.type,
          progress: 100,
          preview: project.subtitle,
          theme: project.tagline
        }
      ]
    : weeks, [weeks, project]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    let frame;
    const updateActiveCard = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const cards = [...track.querySelectorAll(".journey-card-slot")];
        const firstCardWidth = cards[0]?.offsetWidth || 0;
        const focusPoint = track.scrollLeft + firstCardWidth / 2;
        let closest = 0;
        let distance = Number.POSITIVE_INFINITY;

        cards.forEach((card, index) => {
          const cardCentre = card.offsetLeft + card.offsetWidth / 2;
          const nextDistance = Math.abs(cardCentre - focusPoint);
          if (nextDistance < distance) {
            closest = index;
            distance = nextDistance;
          }
        });
        setActiveIndex(closest);
      });
    };

    updateActiveCard();
    track.addEventListener("scroll", updateActiveCard, { passive: true });
    window.addEventListener("resize", updateActiveCard);
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener("scroll", updateActiveCard);
      window.removeEventListener("resize", updateActiveCard);
    };
  }, [journeyItems.length]);

  const goToCard = (index) => {
    const track = trackRef.current;
    const cards = track ? [...track.querySelectorAll(".journey-card-slot")] : [];
    const card = cards[index];
    if (!track || !card) return;
    track.scrollTo({
      left: card.offsetLeft,
      behavior: "smooth"
    });
  };

  const progress = journeyItems.length > 1 ? (activeIndex / (journeyItems.length - 1)) * 100 : 100;

  return (
    <section id="journey" className="lux-section weekly-editorial cinematic-journey">
      <div className="container">
        <div className="journey-deck-header">
          <div>
            <p className="small-label">Cinematic Learning Deck</p>
            <h2>Weekly Learning Journey</h2>
            <span>A curated collection of my professional growth chapters.</span>
          </div>
          <div className="journey-slider-controls" aria-label="Weekly journey controls">
            <button type="button" onClick={() => goToCard(Math.max(activeIndex - 1, 0))} disabled={activeIndex === 0} aria-label="Previous topic">
              <ArrowLeft size={20} />
            </button>
            <span><strong>{String(activeIndex + 1).padStart(2, "0")}</strong> / {String(journeyItems.length).padStart(2, "0")}</span>
            <button type="button" onClick={() => goToCard(Math.min(activeIndex + 1, journeyItems.length - 1))} disabled={activeIndex === journeyItems.length - 1} aria-label="Next topic">
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
        <motion.div
          ref={trackRef}
          className="week-panels cinematic-week-track"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } }
          }}
        >
          {journeyItems.map((week, index) => (
            <motion.div
              key={week.id}
              className={`journey-card-slot ${index === activeIndex ? "is-active" : ""} ${Math.abs(index - activeIndex) === 1 ? "is-neighbour" : ""}`}
              aria-current={index === activeIndex ? "step" : undefined}
              variants={{
                hidden: { opacity: 0, y: 46, scale: .94, filter: "blur(8px)" },
                visible: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", transition: { duration: .72, ease: [0.22, 1, 0.36, 1] } }
              }}
            >
              <WeekPanel
                week={week}
                active={index === activeIndex}
                onOpen={
                  week.id === "grow-green"
                      ? () => onNavigate("grow-green")
                      : () => onNavigate(week.id)
                }
              />
            </motion.div>
          ))}
        </motion.div>
        <div className="journey-story-track" aria-hidden="true">
          <div className="journey-story-fill" style={{ width: `${progress}%` }} />
          <i style={{ left: `${progress}%` }} />
          {journeyItems.map((item, index) => (
            <button
              type="button"
              key={item.id}
              className={index === activeIndex ? "is-active" : ""}
              style={{ left: `${journeyItems.length > 1 ? (index / (journeyItems.length - 1)) * 100 : 0}%` }}
              tabIndex="-1"
              onClick={() => goToCard(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
