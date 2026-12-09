import { useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";
import { Footer, Navbar, type Section } from "./PortfolioContent";
import { useTheme } from "../hooks/useTheme";

export default function Layout() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();
  const active = (pathname.split("/")[1] || "home") as Section;
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return <div style={{ background: "var(--bg)", minHeight: "100vh", color: "var(--text)" }}>
    <Navbar active={active} onNav={section => navigate(section === "home" ? "/" : `/${section}`)} onProjectClose={() => navigate("/projetos")} showBack={pathname.startsWith("/projetos/")} />
    <button type="button" className="theme-switch" onClick={toggleTheme} aria-label={`Ativar tema ${theme === "dark" ? "claro" : "escuro"}`}>
      {theme === "dark" ? "☼ Claro" : "☾ Escuro"}
    </button>
    <main><Outlet /></main><Footer />
  </div>;
}
