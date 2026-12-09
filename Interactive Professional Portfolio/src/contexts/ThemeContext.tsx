import { createContext, useEffect, useState, type ReactNode } from "react";

export const ThemeContext = createContext<{theme: "dark" | "light"; toggleTheme: () => void} | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    try { return localStorage.getItem("art-theme") === "light" ? "light" : "dark"; }
    catch { return "dark"; }
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("art-theme", theme); } catch { /* storage may be unavailable */ }
  }, [theme]);
  return <ThemeContext.Provider value={{ theme, toggleTheme: () => setTheme(current => current === "dark" ? "light" : "dark") }}>{children}</ThemeContext.Provider>;
}
