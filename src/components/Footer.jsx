import React from "react";

export default function Footer({ profile, asPage = false }) {
  return (
    <footer id="contact" className={asPage ? "footer page-footer no-print" : "footer no-print"}>
      <div className="container footer-inner">
        <div>
          <p className="small-label">Contact</p>
          <h2>{profile.name}</h2>
          <p>{profile.university}</p>
        </div>
        <div>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.linkedIn}>LinkedIn</a>
          <a href={profile.github}>GitHub</a>
        </div>
      </div>
    </footer>
  );
}
