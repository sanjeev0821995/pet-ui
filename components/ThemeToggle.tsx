"use client";

import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const stored = window.localStorage.getItem("theme") as "dark" | "light" | null;
    const initial = stored ?? "dark";
    document.documentElement.setAttribute("data-theme", initial);
    setTheme(initial);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    window.localStorage.setItem("theme", next);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-foreground transition hover:border-accent"
      aria-label="Toggle dark and light mode"
    >
      {theme === "dark" ? "Light mode" : "Dark mode"}
    </button>
  );
}
