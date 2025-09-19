import React from "react";

const Input = ({ value, onChange, placeholder, type = "text", className = "" }) => (
  <input
    type={type}
    value={value}
    onChange={(e) => onChange?.(e.target.value)}
    placeholder={placeholder}
    className={`w-full rounded-lg border border-[hsl(var(--border))] bg-white dark:bg-[hsl(var(--card))] px-3 py-2 outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] ${className}`}
  />
);

export default Input;
