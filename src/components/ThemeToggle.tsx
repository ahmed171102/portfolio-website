"use client";

import { useLayoutEffect, type MouseEvent } from "react";
import { MoonIcon, SunIcon } from "./icons";

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => { ready: Promise<void> };
};

export default function ThemeToggle() {
  // The inline script in layout.tsx applies the stored theme before paint.
  // React's dev-mode remount can clear that class, so re-apply it here.
  useLayoutEffect(() => {
    try {
      const stored = localStorage.getItem("theme");
      if (!stored) return;
      document.documentElement.classList.toggle("dark", stored === "dark");
    } catch (error) {
      console.warn("Could not read theme preference", error);
    }
  }, []);

  function toggle(e: MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    const next = !root.classList.contains("dark");
    const doc = document as ViewTransitionDocument;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const applyTheme = () => {
      root.classList.toggle("dark", next);
      try {
        localStorage.setItem("theme", next ? "dark" : "light");
      } catch (error) {
        console.warn("Could not save theme preference", error);
      }
    };

    if (!doc.startViewTransition || reducedMotion) {
      applyTheme();
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    root.style.setProperty(
      "--theme-toggle-x",
      `${rect.left + rect.width / 2}px`
    );
    root.style.setProperty(
      "--theme-toggle-y",
      `${rect.top + rect.height / 2}px`
    );

    doc.startViewTransition(applyTheme);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-foreground/70 transition hover:border-black/20 hover:text-foreground dark:border-white/10 dark:hover:border-white/25 sm:h-9 sm:w-9"
    >
      <SunIcon className="hidden h-4 w-4 dark:block" />
      <MoonIcon className="block h-4 w-4 dark:hidden" />
    </button>
  );
}
