import React from "react";
import { Camera, Hash, Heart } from "lucide-react";

export default function PhotoBoothSection({ project }) {
  return (
    <section className="photo-booth-section">
      <div><Camera size={34} /><p>Interactive Event Moment</p><h2>#GrowGreen Photo Booth Memories</h2>
        <p>At the event, students, lecturers, and staff were invited to snap a photo at our photo booth and share it on social media using the hashtag #GrowGreen. This made the event interactive, memorable, and engaging.</p>
      </div>
      <div className="hashtag-card"><Hash size={28} /><strong>{project.hashtag}</strong><span><Heart size={16} /> Snap. Share. Grow.</span></div>
    </section>
  );
}
