import React from "react";
import { CheckCircle2, Leaf } from "lucide-react";

export default function FeaturedPlantCard() {
  return (
    <section className="featured-plant">
      <div><Leaf size={34} /><p>Featured Plant</p><h2>Snake Plant</h2><h3>Get a Free Snake Plant and Breathe Better</h3></div>
      <div>
        <p>The snake plant was the key featured plant because it is easy to care for and commonly associated with fresher indoor spaces.</p>
        {["Beginner-friendly", "Attractive indoor plant", "Low maintenance", "Supports a refreshing indoor environment"].map((item) => (
          <span key={item}><CheckCircle2 size={17} /> {item}</span>
        ))}
      </div>
    </section>
  );
}
