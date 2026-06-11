import React from "react";
import { ArrowLeft, Target } from "lucide-react";
import ProjectHero from "./ProjectHero.jsx";
import ProjectStats from "./ProjectStats.jsx";
import PlantShowcase from "./PlantShowcase.jsx";
import FeaturedPlantCard from "./FeaturedPlantCard.jsx";
import PhotoBoothSection from "./PhotoBoothSection.jsx";
import ProjectGallery from "./ProjectGallery.jsx";
import ProjectReflection from "./ProjectReflection.jsx";

export default function GroupProjectSection({ project, onBack }) {
  return (
    <main className="grow-project-page">
      <div className="container">
        <button className="grow-back no-print" type="button" onClick={onBack}><ArrowLeft size={17} /> Back to Weekly Journal</button>
        <ProjectHero project={project} />
        <ProjectStats project={project} />
        <section className="grow-section grow-overview">
          <header><p>Project Overview</p><h2>Four groups. One shared green mission.</h2></header>
          <p>{project.overview}</p>
        </section>
        <section className="grow-section">
          <header><p>Our Purpose</p><h2>Project Objectives</h2></header>
          <div className="objective-grid">{project.objectives.map((item, index) => <article key={item}><Target size={20} /><b>0{index + 1}</b><p>{item}</p></article>)}</div>
        </section>
        <PlantShowcase plants={project.plantTypes} />
        <FeaturedPlantCard />
        <PhotoBoothSection project={project} />
        <ProjectGallery photos={project.galleryPhotos} />
        <section className="grow-section grow-two-column">
          <article><p className="grow-label">Teamwork & My Contribution</p><h2>Working together at event scale.</h2><p>{project.contribution}</p><div className="grow-skills">{project.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></article>
          <article><p className="grow-label">Challenges Faced</p><h2>What tested our coordination.</h2><ul>{project.challenges.map((item) => <li key={item}>{item}</li>)}</ul></article>
        </section>
        <section className="grow-section grow-learning"><header><p>Improvements & Learning</p><h2>What I Learned from Grow Green</h2></header><div>{project.learnings.map((item) => <p key={item}>{item}</p>)}</div></section>
        <ProjectReflection project={project} />
      </div>
    </main>
  );
}
