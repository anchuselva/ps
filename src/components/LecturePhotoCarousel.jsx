import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function LecturePhotoCarousel({ photos }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [failedImages, setFailedImages] = useState({});
  const active = photos[index];

  useEffect(() => {
    if (paused || photos.length <= 1) return undefined;
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % photos.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [paused, photos.length]);

  const move = (direction) => {
    setIndex((current) => (current + direction + photos.length) % photos.length);
  };

  useEffect(() => {
    if (!active?.src || failedImages[active.src]) return undefined;
    const image = new Image();
    image.src = active.src;
    image.onerror = () => setFailedImages((current) => ({ ...current, [active.src]: true }));
    return () => {
      image.onerror = null;
    };
  }, [active?.src, failedImages]);

  if (!photos.length) {
    return <div className="photo-empty">Add lecture photos for this week.</div>;
  }

  return (
    <div
      className="photo-carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="carousel-stickers no-print" aria-hidden="true">
        <span>😊</span>
        <span>🧠</span>
        <span>💗</span>
        <span>🌱</span>
      </div>
      <div className="photo-frame">
        <span className="photo-tape" />
        <AnimatePresence mode="wait">
          <motion.div
            className="photo-slide"
            key={active.src}
            initial={{ opacity: 0, x: 40, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -40, scale: 0.96 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="photo-art"
              role="img"
              aria-label={active.alt || active.caption}
              style={failedImages[active.src] ? undefined : { backgroundImage: `url(${active.src})` }}
            >
              {failedImages[active.src] ? "Dining etiquette image will appear here." : null}
            </div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18 }}
            >
              {active.caption}
            </motion.p>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="carousel-controls no-print">
        <button type="button" onClick={() => move(-1)} aria-label="Previous photo">
          <ChevronLeft size={18} />
        </button>
        <div>
          {photos.map((photo, photoIndex) => (
            <button
              className={photoIndex === index ? "active" : ""}
              type="button"
              key={photo.src}
              aria-label={`Show photo ${photoIndex + 1}`}
              onClick={() => setIndex(photoIndex)}
            />
          ))}
        </div>
        <button type="button" onClick={() => move(1)} aria-label="Next photo">
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
