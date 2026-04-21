import { useEffect } from "react";

/**
 * Light theme is locked for this project.
 * The toggle is intentionally a no-op so the UI stays consistently white.
 */
export function useTheme() {
  useEffect(() => {
    document.documentElement.classList.remove("dark");
    try {
      localStorage.setItem("dcode-theme", "light");
    } catch {
      /* ignore */
    }
  }, []);

  return { theme: "light" as const, toggle: () => {} };
}
