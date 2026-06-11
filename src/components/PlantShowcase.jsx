import React from "react";

export default function PlantShowcase({ plants }) {
  return (
    <section className="grow-section">
      <header><p>Plant Collection</p><h2>Plants in Our Grow Green Collection</h2></header>
      <div className="plant-grid">
        {plants.map((plant) => (
          <article key={plant.name}>
            <span className="plant-icon">{plant.icon}</span>
            <div><small>{plant.badge}</small><h3>{plant.name}</h3></div>
            <p>{plant.description}</p>
            <b>Care level: {plant.care}</b>
          </article>
        ))}
      </div>
      <p className="plant-note">Plant names are based on the visible varieties in the project photo and can be updated later if needed.</p>
    </section>
  );
}
