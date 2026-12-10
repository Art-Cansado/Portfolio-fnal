import { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";
import { Footer, Navbar, type Section } from "./PortfolioContent";
import { useTheme } from "../hooks/useTheme";

export default function Layout() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [scrollY, setScrollY] = useState(0);
  const active = (pathname.split("/")[1] || "home") as Section;

  useEffect(() => {
    // Atualiza a posição da página enquanto a pessoa rola.
    const updateScrollPosition = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", updateScrollPosition);
    updateScrollPosition();

    // Remove o evento ao sair da página para evitar acúmulo de listeners.
    return () => window.removeEventListener("scroll", updateScrollPosition);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Calcula quanto da página já foi percorrido, de 0 a 1.
  const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollProgress = pageHeight > 0 ? Math.min(scrollY / pageHeight, 1) : 0;

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh", color: "var(--text)" }}>
      {/* Barra fina que mostra o avanço da leitura da página. */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: 1200,
          width: "100%",
          height: 3,
          background: "var(--line)",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            background: "#e63946",
            transform: `scaleX(${scrollProgress})`,
            transformOrigin: "left",
            transition: "transform 0.1s linear",
          }}
        />
      </div>

      <Navbar
        active={active}
        onNav={(section) => navigate(section === "home" ? "/" : `/${section}`)}
        onProjectClose={() => navigate("/projetos")}
        showBack={pathname.startsWith("/projetos/")}
      />

      <button
        type="button"
        className="theme-switch"
        onClick={toggleTheme}
        aria-label={`Ativar tema ${theme === "dark" ? "claro" : "escuro"}`}
      >
        {theme === "dark" ? "☼ Claro" : "☾ Escuro"}
      </button>

      {/* O botão só aparece depois de rolar para baixo. */}
      {scrollY > 400 && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Voltar ao topo"
          style={{
            position: "fixed",
            zIndex: 1100,
            right: "1rem",
            bottom: "4.3rem",
            border: "1px solid #e63946",
            borderRadius: 6,
            padding: "0.7rem 1rem",
            background: "var(--panel)",
            color: "var(--text)",
            cursor: "pointer",
            font: "600 0.75rem 'JetBrains Mono', monospace",
          }}
        >
          ↑ Topo
        </button>
      )}

      <main><Outlet /></main>
      <Footer />
    </div>
  );
}
