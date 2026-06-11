import React from "react";

export default function ProgressCircle({ value = 0, label = "Progress" }) {
  return (
    <div className="progress-circle" style={{ "--value": `${value * 3.6}deg` }}>
      <div>
        <strong>{value}%</strong>
        <span>{label}</span>
      </div>
    </div>
  );
}
