import { useEffect, useState } from "react";

export type Theme = "dark" | "light";

const STORAGE_KEY = "arka-theme";

function current(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

/**
 * Reads the active theme from the <html data-theme> attribute and stays in
 * sync with it. The attribute is the single source of truth: the no-flash
 * script in index.html sets it before paint, and setTheme() below updates it.
 */
export function useTheme(): Theme {
  const [theme, setTheme] = useState<Theme>(current);

  useEffect(() => {
    const el = document.documentElement;
    const read = () => setTheme(el.dataset.theme === "light" ? "light" : "dark");
    read();
    const observer = new MutationObserver(read);
    observer.observe(el, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  return theme;
}

/** Applies a theme to the document, persists it, and updates the browser UI colour. */
export function setTheme(theme: Theme) {
  const el = document.documentElement;
  el.dataset.theme = theme;
  el.style.colorScheme = theme;
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* storage can be blocked; the attribute change still applies for this visit */
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "light" ? "#f6f4ee" : "#0a0a0b");
}
