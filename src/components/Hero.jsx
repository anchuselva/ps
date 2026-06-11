import React from "react";

export default function Hero({ details, icons }) {
  const GraduationCap = icons.GraduationCap;
  const Sparkles = icons.Sparkles;
  const BriefcaseBusiness = icons.BriefcaseBusiness;

  return (
    <section id="home" className="hero section">
      <div className="hero-orbit hero-orbit-one" />
      <div className="hero-orbit hero-orbit-two" />
      <div className="container hero-grid">
        <div className="hero-copy" data-reveal>
          <p className="eyebrow">Final Viva Portfolio</p>
          <h1>Professional Skills Portfolio</h1>
          <p className="hero-subtitle">
            My Learning Journey Towards Employability and Workplace Readiness
          </p>
          <div className="hero-meta">
            <span>{details.name}</span>
            <span>{details.studentId}</span>
            <span>{details.university}</span>
            <span>{details.moduleName}</span>
          </div>
          <div className="hero-actions">
            <a className="button primary" href="#journey">
              View My Learning Journey
            </a>
            <a className="button secondary" href="/portfolio-report.pdf" download>
              Download Portfolio Report
            </a>
          </div>
        </div>
        <div className="hero-panel glass-card" data-reveal>
          <div className="floating-chip chip-one">
            <GraduationCap size={18} />
            University Portfolio
          </div>
          <div className="hero-card-main">
            <Sparkles size={42} />
            <h2>Workplace Ready</h2>
            <p>
              A polished learning journey covering skills, reflections,
              assessment evidence, and professional growth.
            </p>
          </div>
          <div className="hero-stats">
            <div>
              <strong>11</strong>
              <span>Sessions</span>
            </div>
            <div>
              <strong>50%</strong>
              <span>Portfolio + Viva</span>
            </div>
            <div>
              <BriefcaseBusiness size={22} />
              <span>Career Focus</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
