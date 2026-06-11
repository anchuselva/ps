import React from "react";
import SectionHeader from "./SectionHeader.jsx";

export default function AssessmentBreakdown({ items }) {
  return (
    <section id="assessment" className="section assessment-section" data-reveal>
      <div className="container">
        <SectionHeader
          eyebrow="Assessment Breakdown"
          title="Practical Assessment, Portfolio Evidence, and Viva Readiness"
          text="No final written exam. Practical skills and portfolio evidence are important."
        />
        <div className="assessment-grid">
          {items.map((item) => (
            <article className="assessment-card glass-card" key={item.title} data-reveal>
              <div className="progress-ring" style={{ "--progress": `${item.percent * 3.6}deg` }}>
                <span>{item.percent}%</span>
              </div>
              <h3>{item.title}</h3>
              <ul>
                {item.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
