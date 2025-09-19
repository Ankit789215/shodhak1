import React from "react";

const Button = ({ children, onClick, variant = "primary", disabled, className = "", onMouseDown, onMouseUp }) => {
  const base = "inline-flex items-center justify-center gap-2 rounded-[var(--radius)] px-3 py-2 text-sm font-semibold transition active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--primary)/0.5)] disabled:opacity-60 disabled:cursor-not-allowed";
  const variants = {
    primary: "bg-[hsl(var(--primary))] text-white border border-transparent hover:shadow-[0_4px_30px_5px_hsl(var(--primary)/0.3)]",
    secondary: "bg-white text-[hsl(var(--primary))] border border-[hsl(var(--border))] hover:bg-[hsl(var(--bg))] dark:bg-[hsl(var(--card))]",
    ghost: "bg-transparent text-[hsl(var(--primary))] hover:bg-[hsl(var(--primary)/0.08)] border border-transparent",
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant] ?? variants.primary} ${className}`}
      onMouseDown={(e) => {
        onMouseDown?.(e);
      }}
      onMouseUp={(e) => {
        onMouseUp?.(e);
      }}
    >
      {children}
    </button>
  );
};

export default Button;
