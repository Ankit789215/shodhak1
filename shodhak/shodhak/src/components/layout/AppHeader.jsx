import React from "react";
import Button from "../ui/Button.jsx";

const IconButton = ({ label, onClick, children }) => (
  <Button variant="ghost" onClick={onClick} aria-label={label} className="h-9 w-9 p-0 rounded-full">
    {children}
  </Button>
);

const AppHeader = ({ onMenu, onThemeToggle, isDark }) => (
  <header className="sticky top-0 z-10 border-b border-[hsl(var(--border))] bg-[hsl(var(--card))] flex items-center justify-between px-4 h-14">
    <div className="flex items-center gap-2">
      <IconButton label="Toggle sidebar" onClick={onMenu}>☰</IconButton>
      <strong className="text-base md:text-lg">Career Guidance Dashboard</strong>
    </div>
    <div className="flex items-center gap-1.5">
      <IconButton label="Notifications">🔔</IconButton>
      <IconButton label="Toggle theme" onClick={onThemeToggle}>{isDark ? "🌙" : "🌞"}</IconButton>
      <div className="ml-1 flex items-center gap-2 pl-3">
        <div className="w-9 h-9 rounded-full bg-[hsl(var(--border))] grid place-items-center text-sm font-semibold">RS</div>
      </div>
    </div>
  </header>
);

export default AppHeader;
