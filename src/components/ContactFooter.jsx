import React from "react";

export default function ContactFooter({ details, links, icons }) {
  const Mail = icons.Mail;
  const GraduationCap = icons.GraduationCap;

  return (
    <footer id="contact" className="footer">
      <div className="container footer-grid">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>{details.name}</h2>
          <p>{details.university}</p>
        </div>
        <div className="footer-links">
          <a href={`mailto:${details.email}`}>
            <Mail size={17} />
            {details.email}
          </a>
          {links.slice(1).map((link) => (
            <a href={link.href} key={link.label} target="_blank" rel="noreferrer">
              <GraduationCap size={17} />
              {link.label}
            </a>
          ))}
        </div>
      </div>
      <div className="container copyright">
        <span>
          Copyright 2026 {details.name}. Professional Skills Portfolio.
        </span>
      </div>
    </footer>
  );
}
