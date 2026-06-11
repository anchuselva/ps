import React from "react";
import { ArrowLeft, BookOpen, CheckCircle2, FileText, Lightbulb, Sparkles, XCircle } from "lucide-react";
import LecturePhotoCarousel from "./LecturePhotoCarousel.jsx";

export default function WeekChapterPage({ week, onBack }) {
  const learned = week.learned || [];
  const skills = week.skills || [];
  const activities = week.activities || [];
  const evidence = week.evidence || [];
  const photos = week.photos || [];

  return (
    <main className="week-chapter-page">
      <div className="container">
        <button className="grow-back no-print" type="button" onClick={onBack}>
          <ArrowLeft size={17} /> Back to Weekly Journal
        </button>

        <section className="week-chapter-hero">
          <div>
            <p className="week-chapter-label">Professional Skills Module · Week {week.weekNumber}</p>
            <h1>{week.title}</h1>
            <h2>{week.theme}</h2>
            <p>{week.intro}</p>
            <div className="week-chapter-badges">
              <span><CheckCircle2 size={17} /> {week.status}</span>
              <span><Sparkles size={17} /> {week.progress}% Learning Progress</span>
              <span><BookOpen size={17} /> Weekly Journal Chapter</span>
            </div>
          </div>
          <div className="week-chapter-number">
            <small>WEEK</small>
            <strong>{week.weekNumber}</strong>
            <span>{week.progress}%</span>
          </div>
        </section>

        <section className="grow-section">
          <header><p>Learning Summary</p><h2>What I Learned</h2></header>
          <div className="week-learning-grid">
            {learned.map((item, index) => (
              <article key={`${item}-${index}`}><b>{String(index + 1).padStart(2, "0")}</b><p>{item}</p></article>
            ))}
          </div>
        </section>

        {week.learningOutcomes?.length ? (
          <section className="grow-section week-evidence-section">
            <header><p>Session Goals</p><h2>Learning Outcomes</h2></header>
            <div>{week.learningOutcomes.map((item) => <span key={item}><CheckCircle2 size={17} /> {item}</span>)}</div>
          </section>
        ) : null}

        {week.keyConcepts?.length ? (
          <section className="grow-section">
            <header><p>Topic Summary</p><h2>Key Concepts Covered</h2></header>
            <div className="week-learning-grid">
              {week.keyConcepts.map(([title, description], index) => (
                <article key={title}><b>{String(index + 1).padStart(2, "0")}</b><div><h3>{title}</h3><p>{description}</p></div></article>
              ))}
            </div>
          </section>
        ) : null}

        {week.dos?.length || week.donts?.length ? (
          <section className="grow-section dining-guidance-section">
            <header><p>Practical Guide</p><h2>Dining Do's and Don'ts</h2></header>
            <div className="dining-guidance-grid">
              <article className="dining-dos">
                <h3><CheckCircle2 size={22} /> Do</h3>
                {week.dos?.map((item) => <p key={item}><CheckCircle2 size={17} /> {item}</p>)}
              </article>
              <article className="dining-donts">
                <h3><XCircle size={22} /> Don't</h3>
                {week.donts?.map((item) => <p key={item}><XCircle size={17} /> {item}</p>)}
              </article>
            </div>
          </section>
        ) : null}

        <section className="week-chapter-feature">
          <div>
            <Lightbulb size={34} />
            <p className="week-chapter-label">Skills Developed</p>
            <h2>Professional growth from this session.</h2>
          </div>
          <div className="week-chapter-skills">
            {skills.map((skill) => <span key={skill}>{skill}</span>)}
          </div>
        </section>

        <section className="grow-section">
          <header><p>Practical Learning</p><h2>Activities Completed</h2></header>
          <div className="week-activity-grid">
            {activities.map((activity, index) => (
              <article key={`${activity.title}-${index}`}>
                <span>Activity {index + 1}</span>
                <h3>{activity.title}</h3>
                <p>{activity.description}</p>
              </article>
            ))}
          </div>
        </section>

        {week.cvStructure ? (
          <section className="grow-section week-structure-section">
            <header><p>Professional Document</p><h2>CV Structure</h2></header>
            <div className="week-learning-grid">
              {week.cvStructure.map(([title, description], index) => (
                <article key={title}><b>{String(index + 1).padStart(2, "0")}</b><div><h3>{title}</h3><p>{description}</p></div></article>
              ))}
            </div>
          </section>
        ) : null}

        {week.coverLetterStructure ? (
          <section className="grow-section week-evidence-section">
            <header><p>Professional Document</p><h2>Cover Letter Structure</h2></header>
            <div>{week.coverLetterStructure.map((item, index) => <span key={item}><b>{index + 1}</b> {item}</span>)}</div>
          </section>
        ) : null}

        {photos.length ? (
          <section className="grow-section week-memories">
            <header><p>Visual Evidence</p><h2>Lecture Memories</h2></header>
            <LecturePhotoCarousel photos={photos} />
          </section>
        ) : null}

        <section className="grow-section week-evidence-section">
          <header><p>Portfolio Evidence</p><h2>Evidence Collected</h2></header>
          <div>
            {evidence.map((item) => <span key={item}><FileText size={17} /> {item}</span>)}
          </div>
          {week.documents?.length ? (
            <div className="week-document-links no-print">
              {week.documents.map((document) => <a key={document.path} href={document.path} target="_blank" rel="noreferrer"><FileText size={17} /> View {document.title}</a>)}
            </div>
          ) : null}
        </section>

        {week.negativePoint || week.improvementPlan ? (
          <section className="grow-section grow-two-column">
            <article><p className="grow-label">Weakness / Negative Point</p><h2>Challenge Identified</h2><p>{week.negativePoint}</p></article>
            <article><p className="grow-label">Improvement Plan</p><h2>My Action Plan</h2><p>{week.improvementPlan}</p></article>
          </section>
        ) : null}

        <section className="grow-reflection week-chapter-reflection">
          <p>Personal Reflection</p>
          <h2>My reflection on Week {week.weekNumber}.</h2>
          <blockquote>{week.reflection}</blockquote>
        </section>
      </div>
    </main>
  );
}
