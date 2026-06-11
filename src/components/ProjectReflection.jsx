import React from "react";

export default function ProjectReflection({ project }) {
  return (
    <section className="grow-reflection">
      <p>Personal Reflection</p>
      <h2>A meaningful green collaboration.</h2>
      <blockquote>{project.reflection}</blockquote>
    </section>
  );
}
