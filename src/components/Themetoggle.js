"use client";

import { FaCircleHalfStroke } from "react-icons/fa6";

export default function ThemeToggle() {
  const toggleTheme = () => {
    const root = document.documentElement;
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const current = root.dataset.theme || (systemDark ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";

    root.dataset.theme = next;
    localStorage.setItem("theme", next);
  };

  return (
    <button onClick={toggleTheme} className="btn btn-ghost btn-circle btn-sm" aria-label="Toggle theme">
      <FaCircleHalfStroke />
    </button>
  );
}