import React from "react";
import SectionHeader from "./SectionHeader.jsx";

export default function Reflection() {
  return (
    <section id="reflection" className="section reflection-section">
      <div className="container reflection-card glass-card" data-reveal>
        <SectionHeader
          eyebrow="Final Reflection"
          title="My Professional Development"
          text="This module helped me improve my confidence, communication, employability skills, professional behaviour, and readiness for the workplace. Through practical activities such as CV writing, mock interviews, group projects, and portfolio development, I was able to understand how to present myself professionally and prepare for future career opportunities."
        />
      </div>
    </section>
  );
}
