import React from "react";
import "./BubbleBackground.css";

export default function BubbleBackground() {
  return (
    <div className="bubble-bg">
      {[...Array(30)].map((_, i) => (
        <span key={i} className="bubble"></span>
      ))}
    </div>
  );
}
