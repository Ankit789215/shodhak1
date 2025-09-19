import React from "react";

const Card = ({ children, className = "", onClick }) => (
  <div
    onClick={onClick}
    className={`bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-xl p-4 shadow-sm transition hover:shadow-[0_4px_30px_5px_hsl(var(--primary)/0.15)] ${className}`}
  >
    {children}
  </div>
);

export default Card;
