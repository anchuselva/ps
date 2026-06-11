import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  Eye,
  FileText,
  GraduationCap,
  Printer,
  Sparkles
} from "lucide-react";
import { assetUrl } from "../utils/assetUrl.js";

const REPORT_SKILLS = [
  ["Communication", "Introduction to Professional Skills", 92],
  ["Teamwork", "Grow Green Group Project", 94],
  ["Leadership", "Introduction to Professional Skills", 86],
  ["Emotional Intelligence", "Emotional Intelligence", 92],
  ["CV Writing", "Crafting an Effective CV", 88],
  ["Interview Skills", "Interview Skills", 90],
  ["Portfolio Management", "Portfolio Management", 90],
  ["Ethical Awareness", "Professional Responsibilities and Code of Ethics", 91],
  ["Negotiation", "The Art of Negotiation", 89],
  ["Grooming and Etiquette", "Grooming and Etiquette", 92],
  ["Dining Etiquette", "Dining Etiquette and Table Manners", 93],
  ["Reflection Writing", "Professional Skills Portfolio", 94]
];

const TOPIC_ACCENTS = {
  "week-1": "lavender",
  "week-2": "navy",
  "week-3": "burgundy",
  "week-4": "sage",
  "week-5": "ethics",
  "week-6": "teal",
  "week-9": "negotiation",
  "week-10": "rose",
  "week-11": "gold"
};

const asArray = (value) => (Array.isArray(value) ? value : []);
const cleanText = (value = "") => String(value).replace(/^[^\w]+ /, "");
const shortText = (value = "", limit = 145) =>
  value.length > limit ? `${value.slice(0, limit).trim()}...` : value;

export default function PrintableReport({ profile, weeks, project, previewOnly = false }) {
  const completedWeeks = useMemo(
    () => weeks.filter((week) => week.status === "Completed"),
    [weeks]
  );
  const totalEvidence = completedWeeks.reduce(
    (total, week) => total + asArray(week.evidence).length,
    asArray(project?.galleryPhotos).length
  );
  const totalSkills = new Set([
    ...completedWeeks.flatMap((week) => asArray(week.skills).map(cleanText)),
    ...asArray(project?.skills)
  ]).size;

  const openPreview = () => {
    if (previewOnly) {
      window.location.hash = "#report";
      return;
    }
    document.querySelector(".print-report")?.scrollIntoView({ behavior: "smooth" });
  };

  const backToPortfolio = () => {
    window.location.hash = "#home";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section id="report" className={`report-section ${previewOnly ? "dashboard-report-section" : ""}`}>
      <div className={`container no-print ${previewOnly ? "report-dashboard-preview" : ""}`}>
        <div className="report-preview-intro report-action-panel">
          <div>
            <p className="small-label">Printable Portfolio Report</p>
            <h2>A colourful academic portfolio, ready for submission.</h2>
            <p>
              Preview the complete report as polished A4 pages, then print or save it as a PDF.
            </p>
          </div>
          <div className="report-action-buttons">
            <button className="lux-button secondary" type="button" onClick={openPreview}>
              <Eye size={18} /> Preview Report
            </button>
            <button className="lux-button primary" type="button" onClick={() => window.print()}>
              <Printer size={18} /> Download / Print Report
            </button>
            <button className="lux-button secondary" type="button" onClick={backToPortfolio}>
              <ArrowLeft size={18} /> Back to Portfolio
            </button>
          </div>
        </div>
      </div>

      <article className="print-report">
        <ReportCoverPage profile={profile} />
        <ReportStudentProfile profile={profile} />
        <ReportTableOfContents weeks={completedWeeks} project={project} />
        <ReportDashboard
          topicCount={completedWeeks.length}
          evidenceCount={totalEvidence}
          skillCount={totalSkills}
          project={project}
        />
        {completedWeeks.map((week) => (
          <ReportTopicPage key={week.id} week={week} accent={TOPIC_ACCENTS[week.id] || "navy"} />
        ))}
        {project ? <GrowGreenReport project={project} /> : null}
        <ReportFinalReflection />
      </article>
    </section>
  );
}

function PageLabel({ children }) {
  return <span className="report-page-label">{children}</span>;
}

function ReportCoverPage({ profile }) {
  return (
    <section className="report-page report-cover report-accent-cover">
      <PageLabel>Cover Page</PageLabel>
      <div className="report-cover-shape shape-one" />
      <div className="report-cover-shape shape-two" />
      <div className="report-cover-shape shape-three" />
      <div className="report-cover-top">
        <span className="report-academic-badge"><GraduationCap size={18} /> Academic Portfolio</span>
        <strong>{profile.university || "SCU"}</strong>
      </div>
      <div className="report-cover-copy">
        <p className="report-kicker">Professional Skills Module</p>
        <h1>My Professional Skills Portfolio Report</h1>
        <p className="report-cover-subtitle">
          A Reflective Journey of Employability, Growth, Evidence, and Professional Development
        </p>
        <div className="report-cover-icons" aria-label="Portfolio themes">
          <span><BookOpen size={18} /> Learning</span>
          <span><Sparkles size={18} /> Growth</span>
          <span><Award size={18} /> Evidence</span>
        </div>
      </div>
      <dl className="report-cover-details">
        <div><dt>Student Name</dt><dd>{profile.name || "Anchuga Selvaratnam"}</dd></div>
        <div><dt>Student ID</dt><dd>{profile.studentId || "SA24610389"}</dd></div>
        <div><dt>Module</dt><dd>{profile.moduleName || "Professional Skills"}</dd></div>
        <div><dt>Academic Year</dt><dd>{profile.academicYear || "20__ / 20__"}</dd></div>
      </dl>
    </section>
  );
}

function ReportStudentProfile({ profile }) {
  return (
    <section className="report-page report-student-profile report-accent-teal">
      <PageLabel>Student Profile</PageLabel>
      <ReportHeading icon={<GraduationCap size={20} />} eyebrow="Portfolio Author" title="Student Profile" />
      <div className="report-profile-layout">
        <div className="report-profile-photo">
          <img src={assetUrl("/assets/profile/anchuga.jpg")} alt="Anchuga Selvaratnam" />
        </div>
        <dl className="report-profile-details">
          <div><dt>Name</dt><dd>{profile.name || "Anchuga Selvaratnam"}</dd></div>
          <div><dt>Field</dt><dd>Software Engineering</dd></div>
          <div><dt>Portfolio</dt><dd>Professional Skills Portfolio</dd></div>
          <div><dt>Focus</dt><dd>Employability skills, communication, teamwork, reflection, ethics, and workplace readiness.</dd></div>
        </dl>
      </div>
      <div className="report-intro-card">
        <h3>Profile Statement</h3>
        <p>
          I am Anchuga Selvaratnam, a Software Engineering student. This portfolio reflects my learning
          journey in the Professional Skills module. It includes weekly learning evidence, activities,
          reflections, skills developed, weaknesses identified, and improvement plans. Through this portfolio,
          I present my growth as a student preparing for future academic, internship, and professional opportunities.
        </p>
      </div>
      <div className="report-skill-badges">
        {["Communication", "Teamwork", "Reflection", "Ethical Awareness", "Workplace Readiness", "Professional Growth"].map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
    </section>
  );
}

function ReportTableOfContents({ weeks, project }) {
  const rows = [
    ...weeks.map((week) => ({
      topic: `Topic ${week.weekNumber} - ${week.title}`,
      skill: cleanText(asArray(week.skills)[0] || "Professional development"),
      evidence: `${asArray(week.evidence).length} evidence items`
    })),
    ...(project ? [{ topic: "Professional Skills Group Project - Grow Green", skill: "Teamwork and event planning", evidence: `${asArray(project.galleryPhotos).length} project photos` }] : []),
    { topic: "Final Reflection", skill: "Reflective practice", evidence: "Module-wide reflection" }
  ];

  return (
    <section className="report-page report-accent-navy">
      <PageLabel>Table of Contents</PageLabel>
      <ReportHeading icon={<BookOpen size={20} />} eyebrow="Report Navigation" title="Table of Contents" />
      <p className="report-lead">
        A structured overview of the topics, evidence, and reflective development included in this portfolio.
      </p>
      <ReportTable headers={["No.", "Topic / Week", "Main Skill Developed", "Evidence Included", "Page Status"]}>
        {rows.map((row, index) => (
          <tr key={row.topic}>
            <td>{String(index + 1).padStart(2, "0")}</td>
            <td><strong>{row.topic}</strong></td>
            <td>{row.skill}</td>
            <td>{row.evidence}</td>
            <td><span className="report-status"><CheckCircle2 size={13} /> Included</span></td>
          </tr>
        ))}
      </ReportTable>
      <div className="report-note">
        <FileText size={20} />
        <p>Each completed topic begins on a new page and includes learning, activities, evidence, improvement, and reflection.</p>
      </div>
    </section>
  );
}

function ReportDashboard({ topicCount, evidenceCount, skillCount, project }) {
  const stats = [
    ["Total Topics Completed", topicCount, "navy"],
    ["Total Evidence Items", evidenceCount, "burgundy"],
    ["Skills Developed", skillCount, "gold"],
    ["Group Project Completed", project ? "Yes" : "Pending", "sage"],
    ["Reflection Progress", "100%", "rose"],
    ["Portfolio Readiness", "94%", "teal"]
  ];

  return (
    <section className="report-page report-accent-teal">
      <PageLabel>Summary Dashboard</PageLabel>
      <ReportHeading icon={<Award size={20} />} eyebrow="Portfolio At A Glance" title="Professional Growth Dashboard" />
      <div className="report-dashboard-grid">
        {stats.map(([label, value, tone]) => (
          <article className={`report-stat-card tone-${tone}`} key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </article>
        ))}
      </div>
      <h3 className="report-subheading">Skills Progress Summary</h3>
      <ReportTable headers={["Skill", "Related Topic", "Progress", "Evidence"]}>
        {REPORT_SKILLS.map(([skill, topic, progress]) => (
          <tr key={skill}>
            <td><strong>{skill}</strong></td>
            <td>{topic}</td>
            <td>
              <div className="report-progress-cell">
                <span style={{ width: `${progress}%` }} />
                <b>{progress}%</b>
              </div>
            </td>
            <td><span className="report-evidence-stamp">Verified</span></td>
          </tr>
        ))}
      </ReportTable>
    </section>
  );
}

function ReportTopicPage({ week, accent }) {
  const intro = week.reportIntro || week.intro;
  const outcomes = asArray(week.reportOutcomes || week.learningOutcomes || week.learned);
  const learned = asArray(week.learned);
  const activities = asArray(week.activities);
  const skills = asArray(week.skills).map(cleanText);
  const evidence = asArray(week.reportEvidence || week.evidence).map(cleanText);
  const reflection = week.reportReflection || week.reflection;

  return (
    <>
      <section className={`report-page report-topic-page report-accent-${accent}`}>
        <PageLabel>Topic {week.weekNumber}</PageLabel>
        <div className="report-chapter-header">
          <div>
            <span className="report-chapter-tag">Completed Topic</span>
            <p>Professional Skills Journal / {week.weekNumber}</p>
            <h2>{week.title}</h2>
            <h3>{week.theme}</h3>
          </div>
          <ReportProgress value={week.progress} />
        </div>
        <div className="report-intro-card">
          <h3>Short Introduction</h3>
          <p>{intro}</p>
        </div>
        <h3 className="report-subheading">Learning Outcomes</h3>
        <ReportTable headers={["No.", "Learning Outcome", "Status"]}>
          {outcomes.map((item, index) => (
            <tr key={`${week.id}-outcome-${index}`}>
              <td>{index + 1}</td>
              <td>{cleanText(item)}</td>
              <td><span className="report-status">Achieved</span></td>
            </tr>
          ))}
        </ReportTable>
      </section>

      <section className={`report-page report-accent-${accent}`}>
        <PageLabel>{week.title} / Learning & Activities</PageLabel>
        <ReportHeading icon={<BookOpen size={20} />} eyebrow={`Topic ${week.weekNumber}`} title="Learning and Application" />
        <h3 className="report-subheading">What I Learned</h3>
        <div className="report-learning-grid">
          {learned.map((item, index) => (
            <article key={`${week.id}-learned-${index}`}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{cleanText(item)}</p>
            </article>
          ))}
        </div>
        <h3 className="report-subheading">Activities Completed</h3>
        <ReportTable headers={["Activity", "Description", "Skill Practised"]}>
          {activities.map((activity, index) => (
            <tr key={`${week.id}-activity-${index}`}>
              <td><strong>{activity.title}</strong></td>
              <td>{shortText(activity.description, 180)}</td>
              <td>{skills[index % Math.max(skills.length, 1)] || "Professional practice"}</td>
            </tr>
          ))}
        </ReportTable>
        <h3 className="report-subheading">Skills Developed</h3>
        <div className="report-skill-badges">
          {skills.map((skill) => <span key={skill}>{skill}</span>)}
        </div>
        {week.dos?.length || week.donts?.length ? (
          <>
            <h3 className="report-subheading">Dining Do's and Don'ts</h3>
            <ReportTable headers={["Do", "Don't"]}>
              {Array.from({ length: Math.max(week.dos?.length || 0, week.donts?.length || 0) }, (_, index) => (
                <tr key={`${week.id}-dining-guidance-${index}`}>
                  <td>{week.dos?.[index] || ""}</td>
                  <td>{week.donts?.[index] || ""}</td>
                </tr>
              ))}
            </ReportTable>
          </>
        ) : null}
      </section>

      <section className={`report-page report-accent-${accent}`}>
        <PageLabel>{week.title} / Evidence & Reflection</PageLabel>
        <ReportHeading icon={<Award size={20} />} eyebrow={`Topic ${week.weekNumber}`} title="Evidence, Improvement and Reflection" />
        <h3 className="report-subheading">Evidence Checklist</h3>
        <ReportTable headers={["Evidence Item", "Type", "Included", "Notes"]}>
          {evidence.map((item, index) => (
            <tr key={`${week.id}-evidence-${index}`}>
              <td><strong>{item}</strong></td>
              <td>{index % 3 === 0 ? "Learning material" : index % 3 === 1 ? "Activity evidence" : "Reflection"}</td>
              <td><span className="report-evidence-stamp">Included</span></td>
              <td>Supports this topic's learning journey.</td>
            </tr>
          ))}
        </ReportTable>
        <h3 className="report-subheading">Weakness and Improvement</h3>
        <ReportTable headers={["Area to Improve", "Reason", "Action Plan"]}>
          <tr>
            <td><strong>Development area identified</strong></td>
            <td>{week.negativePoint || "Continuous improvement is required."}</td>
            <td>{week.improvementPlan || "Continue practising and reflecting."}</td>
          </tr>
        </ReportTable>
        <div className="report-reflection-card">
          <span>Personal Reflection</span>
          {(reflection || "").split("\n\n").map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </div>
      </section>

      <section className={`report-page report-accent-${accent}`}>
        <PageLabel>{week.title} / Photo Evidence</PageLabel>
        <ReportHeading icon={<FileText size={20} />} eyebrow={`Topic ${week.weekNumber}`} title="Photo Evidence" />
        <ReportEvidenceGrid photos={week.photos} />
      </section>
    </>
  );
}

function GrowGreenReport({ project }) {
  return (
    <>
      <section className="report-page report-grow-green">
        <PageLabel>Special Project</PageLabel>
        <div className="report-project-hero">
          <span>Professional Skills Group Project</span>
          <h2>Grow Green</h2>
          <h3>"{project.tagline}"</h3>
          <p>{project.overview}</p>
        </div>
        <h3 className="report-subheading">Project Highlights</h3>
        <ReportTable headers={["Highlight", "Project Result", "Status"]}>
          <tr><td>Groups Collaborated</td><td>{project.totalGroups} student groups</td><td><span className="report-status">Completed</span></td></tr>
          <tr><td>Plants Prepared</td><td>{project.totalPlants} indoor plants</td><td><span className="report-status">Prepared</span></td></tr>
          <tr><td>Plants Adopted</td><td>{project.totalPlants} plants</td><td><span className="report-status">100% Adopted</span></td></tr>
          <tr><td>Venue</td><td>{project.location}</td><td><span className="report-status">Event Complete</span></td></tr>
          <tr><td>Social Campaign</td><td>{project.hashtag}</td><td><span className="report-status">Shared</span></td></tr>
        </ReportTable>
        <h3 className="report-subheading">Project Objectives</h3>
        <ReportTable headers={["No.", "Objective", "Outcome"]}>
          {project.objectives.map((item, index) => (
            <tr key={item}><td>{index + 1}</td><td>{item}</td><td><span className="report-evidence-stamp">Achieved</span></td></tr>
          ))}
        </ReportTable>
      </section>

      <section className="report-page report-grow-green">
        <PageLabel>Grow Green / Contribution</PageLabel>
        <ReportHeading icon={<Sparkles size={20} />} eyebrow="Collaborative Practice" title="My Contribution and Development" />
        <div className="report-intro-card"><h3>My Contribution</h3><p>{project.contribution}</p></div>
        <h3 className="report-subheading">Skills Developed</h3>
        <ReportTable headers={["Skill", "How I Practised It", "Project Evidence"]}>
          {project.skills.map((skill, index) => (
            <tr key={skill}>
              <td><strong>{skill}</strong></td>
              <td>{shortText(project.contribution, 150)}</td>
              <td>{index % 2 ? "Photo booth and participant engagement" : "Event planning and plant adoption activity"}</td>
            </tr>
          ))}
        </ReportTable>
        <h3 className="report-subheading">Challenges and Learning</h3>
        <ReportTable headers={["Challenge", "Learning / Response"]}>
          {project.challenges.map((challenge, index) => (
            <tr key={challenge}><td>{challenge}</td><td>{project.learnings[index] || project.learnings[0]}</td></tr>
          ))}
        </ReportTable>
        <div className="report-reflection-card"><span>Project Reflection</span><p>{project.reflection}</p></div>
      </section>

      <section className="report-page report-grow-green">
        <PageLabel>Grow Green / Photo Evidence</PageLabel>
        <ReportHeading icon={<Award size={20} />} eyebrow="#GrowGreen" title="Project Photo Evidence" />
        <ReportEvidenceGrid photos={project.galleryPhotos} />
      </section>
    </>
  );
}

function ReportFinalReflection() {
  const sections = [
    ["What I learned from the module", "I learned that professional success depends on communication, responsibility, emotional awareness, preparation, reflection, and the ability to work respectfully with others."],
    ["Skills I developed", "Across the module I strengthened communication, teamwork, leadership, interview preparation, ethical awareness, negotiation, professional presentation, and reflective writing."],
    ["Challenges I faced", "Some topics required me to move beyond theory, recognise weaknesses honestly, and practise professional behaviours with greater confidence and consistency."],
    ["How I improved", "I improved by participating in activities, reviewing evidence, seeking feedback, creating action plans, and reflecting on how each skill applies to future workplace situations."],
    ["How this portfolio supports my future career", "This portfolio provides organised evidence of my growth and helps me explain my professional readiness clearly during interviews, placements, and future career opportunities."]
  ];

  return (
    <section className="report-page report-final-reflection">
      <PageLabel>Final Reflection</PageLabel>
      <ReportHeading icon={<GraduationCap size={22} />} eyebrow="Looking Forward" title="My Professional Growth Reflection" />
      <div className="report-final-grid">
        {sections.map(([title, text], index) => (
          <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{text}</p></article>
        ))}
      </div>
      <blockquote>
        "This portfolio represents my journey from learning professional skills to applying them with confidence."
      </blockquote>
      <div className="report-signoff">
        <span>Prepared by</span>
        <strong>Anchuga Selvaratnam</strong>
        <small>Professional Skills Portfolio</small>
      </div>
    </section>
  );
}

function ReportHeading({ icon, eyebrow, title }) {
  return (
    <header className="report-heading">
      <span>{icon}</span>
      <div><p>{eyebrow}</p><h2>{title}</h2></div>
    </header>
  );
}

function ReportProgress({ value = 0 }) {
  return (
    <div className="report-progress-ring" style={{ "--report-progress": `${value * 3.6}deg` }}>
      <div><strong>{value}%</strong><span>Learning Progress</span></div>
    </div>
  );
}

function ReportTable({ headers, children }) {
  return (
    <div className="report-table-wrap">
      <table className="report-table">
        <thead><tr>{headers.map((header) => <th key={header}>{header}</th>)}</tr></thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

function ReportEvidenceGrid({ photos = [] }) {
  const displayPhotos = asArray(photos).slice(0, 8);
  return (
    <div className="report-photo-grid report-evidence-grid">
      {displayPhotos.map((photo, index) => <ReportEvidenceImage key={`${photo.src}-${index}`} photo={photo} />)}
      {displayPhotos.length === 0 ? (
        <figure className="report-photo-placeholder"><div><FileText size={30} /></div><figcaption>Photo evidence will be added here.</figcaption></figure>
      ) : null}
    </div>
  );
}

function ReportEvidenceImage({ photo }) {
  const [failed, setFailed] = useState(false);
  return (
    <figure className={failed ? "report-photo-placeholder" : ""}>
      <div>
        {!failed ? (
          <img src={photo.src} alt={photo.alt || photo.caption || "Portfolio evidence"} onError={() => setFailed(true)} />
        ) : (
          <><FileText size={30} /><span>Photo evidence will be added here.</span></>
        )}
      </div>
      <figcaption>{photo.caption || photo.title || "Portfolio evidence"}</figcaption>
    </figure>
  );
}
