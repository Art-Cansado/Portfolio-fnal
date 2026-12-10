import { useState, useEffect } from "react";
// ─── Types ───────────────────────────────────────────────────────────────────

export type Section = "home" | "sobre" | "skills" | "projetos" | "contato";
export type ProjectId = "manual-sobrevivencia-ceuma" | "aqualert" | "adequa" | "portops";

interface Project {
  id: ProjectId;
  name: string;
  tagline: string;
  summary: string;
  image?: string;
  cover: string;
  tags: string[];
  problem: string;
  solution: string;
  features: string[];
  techs: string[];
}

// ─── Data ────────────────────────────────────────────────────────────────────

export const PROJECTS: Project[] = [
  {
    id: "manual-sobrevivencia-ceuma",
    name: "Manual de Sobrevivência do Aluno",
    tagline: "Um guia feito por alunos para novos alunos",
    summary:
      "Criamos este guia em grupo para ajudar quem está chegando à CEUMA a encontrar salas, conhecer os laboratórios e descobrir qual setor procurar quando precisa de ajuda.",
    cover: "#2a1015",
    tags: ["HTML", "CSS", "JavaScript"],
    problem:
      "Quem chega à universidade pela primeira vez pode ter dificuldade para se localizar, entender a estrutura dos laboratórios e identificar o setor certo para resolver cada necessidade.",
    solution:
      "Em grupo, reunimos as informações essenciais em um guia direto e organizado, pensado para tornar os primeiros dias na CEUMA mais simples e acolhedores.",
    features: [
      "Orientações para encontrar salas",
      "Apresentação dos laboratórios",
      "Indicação dos setores de atendimento",
      "Informações organizadas para consulta rápida",
      "Conteúdo pensado para novos alunos",
    ],
    techs: ["HTML", "CSS", "JavaScript", "Figma"],
  },
  {
    id: "aqualert",
    name: "Aqualert",
    tagline: "Quando a água sobe, a cidade precisa saber",
    summary: "Informação local sobre alagamentos para quem vive e planeja a cidade. O projeto reúne registros e pontos de atenção em uma visão acessível.",
    cover: "#112b42",
    tags: ["Mapas", "Dados", "Alagamentos"],
    problem: "Alagamentos afetam moradia, deslocamento e comércio. Informações dispersas dificultam acompanhar o que acontece em cada área.",
    solution: "A equipe apresentou um mapa com pontos de atenção, relatos da comunidade e um painel para consultar registros e histórico, com primeiro piloto em São Luís.",
    features: ["Mapa de pontos de atenção", "Relatos com localização e fotografia", "Painel de registros e histórico", "Comparação de cenários de chuva, drenagem e ocupação"],
    techs: ["Mapas", "Dados", "Planejamento urbano"],
  },
  {
    id: "adequa",
    name: "Adequa",
    tagline: "Dados organizados, decisões mais claras",
    summary: "Solução para inventariar, validar e acompanhar dados com rastreabilidade e painéis de visualização.",
    cover: "#291b39",
    tags: ["Validação", "Dados", "Dashboards"],
    problem: "Dados distribuídos entre setores pedem um processo claro de validação, acompanhamento e rastreabilidade.",
    solution: "O projeto demonstrado reúne inventário de dados, fluxo de validação e dashboards de acompanhamento.",
    features: ["Inventário de dados", "Workflow de validação", "Rastreabilidade das informações", "Dashboards de acompanhamento"],
    techs: ["Validação", "Rastreabilidade", "Dashboards"],
  },
  {
    id: "portops",
    name: "PortOps",
    tagline: "Sem integração, sem operação",
    summary: "Plataforma de gestão portuária da equipe Evereste, voltada à integração da comunicação e ao acompanhamento operacional.",
    cover: "#30251c",
    tags: ["Gestão", "Logística", "Portos"],
    problem: "A comunicação fragmentada entre muitos setores contribui para lentidão e atrasos nas operações portuárias.",
    solution: "A proposta integra dashboard, acompanhamento das operações e comunicação entre equipes em uma plataforma.",
    features: ["Dashboard operacional", "Acompanhamento das operações", "Comunicação entre setores", "Visão integrada das informações"],
    techs: ["Gestão", "Logística", "Comunicação"],
  },
];

const SKILLS = [
  { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg", color: "#E34F26" },
  { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg", color: "#1572B6" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg", color: "#F7DF1E" },
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg", color: "#61DAFB" },
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg", color: "#3776AB" },
  { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg", color: "#ED8B00" },
  { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg", color: "#339933" },
  { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg", color: "#4479A1" },
  { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg", color: "#4169E1" },
  { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg", color: "#F05032" },
  { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg", color: "#FFFFFF" },
  { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg", color: "#F24E1E" },
];

const NAV_LINKS: { label: string; id: Section }[] = [
  { label: "Home", id: "home" },
  { label: "Sobre", id: "sobre" },
  { label: "Skills", id: "skills" },
  { label: "Projetos", id: "projetos" },
  { label: "Contato", id: "contato" },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

export function Navbar({
  active,
  onNav,
  onProjectClose,
  showBack,
}: {
  active: Section;
  onNav: (s: Section) => void;
  onProjectClose: () => void;
  showBack: boolean;
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: scrolled ? "var(--header)" : "var(--bg)",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid var(--line-subtle)" : "1px solid transparent",
        transition: "all 0.3s ease",
        padding: "0 2rem",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 64,
        }}
      >
        <button
          onClick={() => {
            onProjectClose();
            onNav("home");
          }}
          style={{
            fontFamily: "'Exo 2', sans-serif",
            fontWeight: 800,
            fontSize: "1.4rem",
            color: "var(--text)",
            background: "none",
            border: "none",
            cursor: "pointer",
            letterSpacing: "-0.02em",
            display: "flex",
            alignItems: "center",
            gap: "2px",
          }}
        >
          <span>Art</span>
          <span style={{ color: "#e63946" }}>_</span>
        </button>

        {showBack ? (
          <button
            onClick={onProjectClose}
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 500,
              fontSize: "0.875rem",
              color: "var(--muted)",
              background: "none",
              border: "1px solid var(--line)",
              borderRadius: "6px",
              padding: "8px 16px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#e63946";
              (e.currentTarget as HTMLButtonElement).style.borderColor = "#e63946";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "var(--muted)";
              (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--line)";
            }}
          >
            ← Voltar
          </button>
        ) : (
          <div className="nav-links" style={{ display: "flex", gap: "2rem" }}>
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => onNav(link.id)}
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 500,
                  fontSize: "0.875rem",
                  color: active === link.id ? "#e63946" : "var(--muted)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  letterSpacing: "0.02em",
                  transition: "color 0.2s",
                  position: "relative",
                  padding: "4px 0",
                }}
                onMouseEnter={(e) => {
                  if (active !== link.id)
                    (e.currentTarget as HTMLButtonElement).style.color = "var(--text)";
                }}
                onMouseLeave={(e) => {
                  if (active !== link.id)
                    (e.currentTarget as HTMLButtonElement).style.color = "var(--muted)";
                }}
              >
                {link.label}
                {active === link.id && (
                  <span
                    style={{
                      position: "absolute",
                      bottom: -2,
                      left: 0,
                      right: 0,
                      height: 2,
                      background: "#e63946",
                      borderRadius: 1,
                    }}
                  />
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}

function RedDot() {
  return (
    <span
      style={{
        display: "inline-block",
        width: 8,
        height: 8,
        borderRadius: "50%",
        background: "#e63946",
        marginLeft: 4,
      }}
    />
  );
}

function Tag({ label }: { label: string }) {
  return (
    <span
      style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: "0.7rem",
        color: "var(--muted)",
        background: "var(--surface)",
        border: "1px solid var(--line)",
        borderRadius: "4px",
        padding: "3px 8px",
        letterSpacing: "0.05em",
      }}
    >
      {label}
    </span>
  );
}

function AccentButton({
  children,
  onClick,
  outline,
  compact,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  outline?: boolean;
  compact?: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontFamily: "'Exo 2', sans-serif",
        fontWeight: 600,
        fontSize: compact ? "0.8rem" : "0.875rem",
        letterSpacing: "0.05em",
        textTransform: "uppercase",
        padding: compact ? "10px 20px" : "12px 28px",
        borderRadius: "6px",
        cursor: "pointer",
        transition: "all 0.25s ease",
        background: outline
          ? hovered
            ? "#e63946"
            : "transparent"
          : hovered
            ? "#c1121f"
            : "#e63946",
        color: "var(--text)",
        border: outline ? "1px solid #e63946" : "1px solid transparent",
        transform: hovered ? "translateY(-1px)" : "translateY(0)",
      }}
    >
      {children}
    </button>
  );
}

// ─── Sections ─────────────────────────────────────────────────────────────────

export function HomeSection({ onNav }: { onNav: (s: Section) => void }) {
  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        padding: "0 2rem",
      }}
    >
      {/* Background grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(230,57,70,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(230,57,70,0.055) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          pointerEvents: "none",
        }}
      />
      {/* Radial glow */}
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 600,
          height: 600,
          background:
            "radial-gradient(circle, rgba(230,57,70,0.14) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%", position: "relative" }}>
        <div style={{ marginBottom: "1rem" }}>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.8rem",
              color: "#e63946",
              letterSpacing: "0.1em",
            }}
          >
            &gt; Olá, eu sou
          </span>
        </div>

        <h1
          style={{
            fontFamily: "'Exo 2', sans-serif",
            fontWeight: 900,
            fontSize: "clamp(3rem, 8vw, 7rem)",
            lineHeight: 1,
            letterSpacing: "-0.03em",
            color: "var(--text)",
            marginBottom: "1rem",
          }}
        >
          Arthur
          <span style={{ color: "#e63946" }}>.</span>
        </h1>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            marginBottom: "2rem",
            flexWrap: "wrap",
          }}
        >
          <h2
            style={{
              fontFamily: "'Exo 2', sans-serif",
              fontWeight: 300,
              fontSize: "clamp(1.4rem, 3.5vw, 2.8rem)",
              color: "var(--muted)",
              letterSpacing: "0.02em",
            }}
          >
            Desenvolvedor Full Stack
          </h2>
          <span
            style={{
              height: 2,
              width: 60,
              background: "#e63946",
              borderRadius: 1,
              display: "inline-block",
            }}
          />
        </div>

        <p
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: "1.05rem",
            color: "var(--muted)",
            maxWidth: 480,
            lineHeight: 1.7,
            marginBottom: "3rem",
          }}
        >
          Transformando lógica em experiências — código limpo, interfaces pensadas, soluções que importam.
        </p>

        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <AccentButton onClick={() => onNav("sobre")}>Sobre mim</AccentButton>
          <AccentButton onClick={() => onNav("projetos")} outline>
            Ver Projetos
          </AccentButton>
        </div>

        <div className="home-side-panel">
          <figure className="home-portrait">
            <img
              src="https://raw.githubusercontent.com/Art-Cansado/Portfolio-fnal/main/Interactive%20Professional%20Portfolio/src/assets/arthur-retrato.png"
              alt="Retrato de Arthur"
              width="150"
              height="150"
            />
            <figcaption>Estudante de Engenharia da Computação na CEUMA.</figcaption>
          </figure>

          <div className="home-tech-panel">
            <span className="home-tech-heading">TECNOLOGIAS EM FOCO</span>
            <div className="home-tech-grid">
              {["JavaScript", "Python", "HTML", "CSS"].map((tech) => (
                <button
                  key={tech}
                  type="button"
                  className="home-tech-chip"
                  onClick={() => onNav("skills")}
                  aria-label={`Ver skills: ${tech}`}
                >
                  {tech}<span aria-hidden="true">↗</span>
                </button>
              ))}
            </div>
            <p className="home-tech-hint">Clique em uma tecnologia para explorar as skills.</p>
          </div>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          animation: "pulse 2s infinite",
        }}
      >
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.65rem",
            color: "var(--muted-dark)",
            letterSpacing: "0.15em",
          }}
        >
          SCROLL
        </span>
        <div
          style={{
            width: 1,
            height: 32,
            background: "linear-gradient(to bottom, var(--muted-dark), transparent)",
          }}
        />
      </div>
    </section>
  );
}

export function SobreSection({ onNext }: { onNext: () => void }) {
  return (
    <section
      id="sobre"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "8rem 2rem",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          width: "100%",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 360px), 1fr))",
          gap: "6rem",
          alignItems: "center",
        }}
      >
        {/* Left */}
        <div>
          <div style={{ marginBottom: "1.5rem" }}>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.75rem",
                color: "#e63946",
                letterSpacing: "0.12em",
              }}
            >
              01 / SOBRE
            </span>
          </div>

          <h2
            style={{
              fontFamily: "'Exo 2', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2.2rem, 4vw, 3.5rem)",
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "var(--text)",
              marginBottom: "2rem",
            }}
          >
            Construindo o
            <br />
            futuro com <span style={{ color: "#e63946" }}>código</span>
          </h2>

          <div
            style={{
              width: 48,
              height: 2,
              background: "#e63946",
              marginBottom: "2rem",
            }}
          />

          <p
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: "1rem",
              color: "var(--muted)",
              lineHeight: 1.8,
              marginBottom: "1.5rem",
            }}
          >
            Desde pequeno, tecnologia sempre foi minha maior curiosidade. O que começou como encantamento
            por computadores evoluiu naturalmente para programação — e foi amor à primeira linha de código.
          </p>
          <p
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: "1rem",
              color: "var(--muted)",
              lineHeight: 1.8,
              marginBottom: "1.5rem",
            }}
          >
            Hoje, como estudante de Engenharia da Computação na CEUMA (2º período), vivo esse interesse
            diariamente. Gosto de programar, mas não me limito ao código: busco entender design,
            experiência do usuário e como criar interfaces que sejam bonitas, organizadas e intuitivas.
          </p>
          <p
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: "1rem",
              color: "var(--muted)",
              lineHeight: 1.8,
            }}
          >
            Meu objetivo é claro — tornar-me um excelente desenvolvedor Full Stack e, futuramente,
            contribuir em grandes projetos dentro de empresas que movem a indústria de tecnologia.
          </p>
          <div style={{ marginTop: "2rem" }}>
            <AccentButton onClick={onNext} compact>Minhas habilidades →</AccentButton>
          </div>
        </div>

        {/* Right */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {[
            {
              icon: "⌨",
              title: "Desenvolvedor",
              desc: "Código limpo, soluções eficientes e atenção aos detalhes técnicos.",
            },
            {
              icon: "◻",
              title: "Designer",
              desc: "Interfaces que equilibram estética com funcionalidade e usabilidade.",
            },
            {
              icon: "◈",
              title: "Estudante",
              desc: "Engenharia da Computação · CEUMA · 2º período · aprendendo sempre.",
            },
          ].map((item) => (
            <AboutCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutCard({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "var(--panel)",
        border: `1px solid ${hovered ? "#e63946" : "var(--line-subtle)"}`,
        borderRadius: "8px",
        padding: "1.5rem",
        display: "flex",
        gap: "1.25rem",
        alignItems: "flex-start",
        transition: "all 0.25s ease",
        transform: hovered ? "translateX(6px)" : "translateX(0)",
        cursor: "default",
      }}
    >
      <div
        style={{
          width: 40,
          height: 40,
          background: hovered ? "#e63946" : "var(--surface)",
          borderRadius: "6px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "1.1rem",
          transition: "background 0.25s",
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      <div>
        <div
          style={{
            fontFamily: "'Exo 2', sans-serif",
            fontWeight: 700,
            fontSize: "1rem",
            color: "var(--text)",
            marginBottom: "0.375rem",
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: "0.875rem",
            color: "var(--muted-dim)",
            lineHeight: 1.6,
          }}
        >
          {desc}
        </div>
      </div>
    </div>
  );
}

export function SkillsSection({ onNext }: { onNext: () => void }) {
  return (
    <section
      id="skills"
      style={{
        minHeight: "100vh",
        padding: "8rem 2rem",
        background: "var(--panel-alt)",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ marginBottom: "1rem" }}>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.75rem",
              color: "#e63946",
              letterSpacing: "0.12em",
            }}
          >
            02 / SKILLS
          </span>
        </div>
        <h2
          style={{
            fontFamily: "'Exo 2', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2.2rem, 4vw, 3.5rem)",
            letterSpacing: "-0.03em",
            color: "var(--text)",
            marginBottom: "1rem",
          }}
        >
          Ferramentas & <span style={{ color: "#e63946" }}>Tecnologias</span>
        </h2>
        <p
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: "0.95rem",
            color: "var(--muted-dim)",
            marginBottom: "3rem",
            maxWidth: 500,
            lineHeight: 1.7,
          }}
        >
          Tecnologias e ferramentas que uso nos meus projetos.
        </p>
        <div className="mx-auto grid w-full max-w-4xl grid-cols-3 gap-x-4 gap-y-7 sm:grid-cols-4 lg:grid-cols-6">
          {SKILLS.map((skill) => (
            <div
              key={skill.name}
              className="skill-item"
              title={skill.name}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "0.65rem",
                minWidth: 0,
              }}
            >
              <div
                style={{
                  width: "clamp(3.75rem, 9vw, 5rem)",
                  height: "clamp(3.75rem, 9vw, 5rem)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "rgba(255, 255, 255, 0.07)",
                  border: "7px solid rgba(255, 255, 255, 0.035)",
                  boxShadow: `0 8px 24px rgba(0, 0, 0, 0.22), 0 0 18px ${skill.color}22`,
                }}
              >
                <img
                  src={skill.icon}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  style={{
                    width: "2.3rem",
                    height: "2.3rem",
                    objectFit: "contain",
                    filter: skill.name === "GitHub" ? "brightness(0) invert(1)" : undefined,
                  }}
                />
              </div>
              <span
                style={{
                  width: "100%",
                  color: "var(--muted-dim)",
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: "0.72rem",
                  lineHeight: 1.2,
                  textAlign: "center",
                  whiteSpace: "nowrap",
                }}
              >
                {skill.name}
              </span>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "center", marginTop: "2.5rem" }}>
          <AccentButton onClick={onNext} compact>Minhas construções →</AccentButton>
        </div>
      </div>
    </section>
  );
}

export function ProjetosSection({
  onProjectOpen,
  onContact,
}: {
  onProjectOpen: (id: ProjectId) => void;
  onContact: () => void;
}) {
  // Guarda o texto digitado para filtrar os projetos na tela.
  const [searchTerm, setSearchTerm] = useState("");

  // Compara a busca com o nome, a descrição curta e as tags de cada projeto.
  const filteredProjects = PROJECTS.filter((project) => {
    // A busca compara apenas o nome dos projetos.
    return project.name.toLowerCase().includes(searchTerm.trim().toLowerCase());
  });

  return (
    <section
      id="projetos"
      style={{
        minHeight: "calc(100vh - 83px)",
        padding: "4.5rem 2rem 1.25rem",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ marginBottom: "1rem" }}>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.75rem",
              color: "#e63946",
              letterSpacing: "0.12em",
            }}
          >
            03 / PROJETOS
          </span>
        </div>
        <h2
          style={{
            fontFamily: "'Exo 2', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2.2rem, 4vw, 3.5rem)",
            letterSpacing: "-0.03em",
            color: "var(--text)",
            marginBottom: "1rem",
          }}
        >
          O que eu <span style={{ color: "#e63946" }}>construí</span>
        </h2>
        <p
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: "0.95rem",
            color: "var(--muted-dim)",
            marginBottom: "0.5rem",
            maxWidth: 480,
            lineHeight: 1.7,
          }}
        >
          Projetos que refletem minha trajetória — da ideia ao produto funcional.
        </p>

        <label
          htmlFor="project-search"
          style={{
            display: "block",
            fontFamily: "'Outfit', sans-serif",
            fontSize: "0.85rem",
            color: "var(--muted)",
            marginBottom: "0.5rem",
          }}
        >
          Buscar por projeto
        </label>
        <input
          id="project-search"
          type="search"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Pesquise pelo projeto..."
          style={{
            width: "100%",
            maxWidth: 420,
            boxSizing: "border-box",
            padding: "0.8rem 1rem",
            marginBottom: "0.5rem",
            color: "var(--text)",
            background: "var(--panel)",
            border: "1px solid var(--line)",
            borderRadius: 6,
            font: "inherit",
            outlineColor: "#e63946",
          }}
        />
        <p
          aria-live="polite"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.72rem",
            color: "var(--muted-dark)",
            marginBottom: "0.65rem",
          }}
        >
          {filteredProjects.length} {filteredProjects.length === 1 ? "projeto encontrado" : "projetos encontrados"}
        </p>

        {filteredProjects.length > 0 ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))",
              gap: "1rem",
            }}
          >
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onClick={() => onProjectOpen(project.id)}
              />
            ))}
          </div>
        ) : (
          <p
            role="status"
            style={{
              padding: "1.5rem",
              color: "var(--muted)",
              background: "var(--panel)",
              border: "1px solid var(--line-subtle)",
              borderRadius: 8,
              fontFamily: "'Outfit', sans-serif",
            }}
          >
            Nenhum projeto encontrado. Tente buscar pelo nome do projeto.
          </p>
        )}
        <div style={{ display: "flex", justifyContent: "center", marginTop: "1rem" }}>
          <AccentButton onClick={onContact} compact>Entre em contato →</AccentButton>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, onClick }: { project: Project; onClick: () => void }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onClick(); } }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "var(--panel)",
        border: `1px solid ${hovered ? "#e63946" : "var(--line-subtle)"}`,
        borderRadius: "10px",
        overflow: "hidden",
        cursor: "pointer",
        transition: "all 0.3s ease",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hovered ? "0 20px 60px rgba(230,57,70,0.1)" : "none",
      }}
    >
      <div
        style={{
          height: 86,
          overflow: "hidden",
          position: "relative",
          background: "var(--surface)",
        }}
      >
        {project.image ? <img
          src={project.image}
          alt={project.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.5s ease",
            transform: hovered ? "scale(1.05)" : "scale(1)",
            filter: "brightness(0.6)",
          }}
        /> : <div aria-hidden="true" className="project-cover-art" style={{ background: `radial-gradient(circle at 75% 25%, ${project.cover}, #111 75%)` }}></div>}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: hovered
              ? "linear-gradient(to top, rgba(9,9,9,0.9) 0%, rgba(9,9,9,0.2) 100%)"
              : "linear-gradient(to top, rgba(9,9,9,0.7) 0%, transparent 100%)",
            transition: "all 0.3s",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 10,
            left: 12,
            display: "flex",
            gap: "0.5rem",
            flexWrap: "wrap",
          }}
        >
          {project.tags.map((t) => (
            <Tag key={t} label={t} />
          ))}
        </div>
      </div>

      <div style={{ padding: "0.85rem 1rem" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: "0.3rem",
          }}
        >
          <h3
            style={{
              fontFamily: "'Exo 2', sans-serif",
              fontWeight: 800,
              fontSize: "1.1rem",
              color: "var(--text)",
              letterSpacing: "-0.02em",
            }}
          >
            {project.name}
          </h3>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.7rem",
              color: hovered ? "#e63946" : "var(--muted-dark)",
              transition: "color 0.2s",
            }}
          >
            →
          </span>
        </div>
        <p
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: "0.8rem",
            color: "var(--muted-dim)",
            lineHeight: 1.7,
          }}
        >
          {project.tagline}
        </p>
      </div>
    </div>
  );
}

export function ContatoSection() {
  const [emailCopied, setEmailCopied] = useState(false);

  // Copia o endereço para a pessoa colar onde preferir.
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("arthursarges5@gmail.com");
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2500);
    } catch {
      setEmailCopied(false);
    }
  };

  return (
    <section
      id="contato"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "8rem 2rem",
        background: "var(--panel-alt)",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%" }}>
        <div style={{ maxWidth: 680 }}>
          <div style={{ marginBottom: "1rem" }}>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.75rem",
                color: "#e63946",
                letterSpacing: "0.12em",
              }}
            >
              04 / CONTATO
            </span>
          </div>
          <h2
            style={{
              fontFamily: "'Exo 2', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2.2rem, 4vw, 3.5rem)",
              letterSpacing: "-0.03em",
              color: "var(--text)",
              marginBottom: "1.5rem",
              lineHeight: 1.05,
            }}
          >
            Vamos construir algo
            <br />
            <span style={{ color: "#e63946" }}>juntos</span>
            <span style={{ color: "#e63946" }}>?</span>
          </h2>

          <p
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: "1rem",
              color: "var(--muted)",
              lineHeight: 1.8,
              marginBottom: "1rem",
            }}
          >
            Estou sempre aberto a novas oportunidades, colaborações e conversas sobre tecnologia.
            Seja um projeto, uma ideia ou apenas um papo sobre desenvolvimento — pode entrar em contato.
          </p>
          <p
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: "1rem",
              color: "var(--muted)",
              lineHeight: 1.8,
              marginBottom: "3rem",
            }}
          >
            Você também pode acompanhar meus projetos e contribuições diretamente no meu GitHub.
          </p>

          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <a
              href="https://github.com/Art-Cansado"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "none" }}
            >
              <div
                style={{
                  fontFamily: "'Exo 2', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.875rem",
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  padding: "12px 28px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  background: "#e63946",
                  color: "var(--text)",
                  border: "1px solid transparent",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub
              </div>
            </a>

            <button
              type="button"
              onClick={copyEmail}
              aria-label="Copiar endereço de e-mail"
              style={{
                fontFamily: "'Exo 2', sans-serif",
                fontWeight: 600,
                fontSize: "0.875rem",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                padding: "12px 28px",
                borderRadius: "6px",
                cursor: "pointer",
                background: "transparent",
                color: "var(--text)",
                border: "1px solid var(--line)",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              {emailCopied ? "✓ E-mail copiado" : "✉ E-mail"}
            </button>
          </div>
          {emailCopied && (
            <p role="status" style={{ color: "var(--muted)", fontFamily: "'Outfit', sans-serif" }}>
              arthursarges5@gmail.com copiado para a área de transferência.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export function ProjectPage({ project, onBack }: { project: Project; onBack: () => void }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--bg)",
        paddingTop: 64,
      }}
    >
      {/* Hero image */}
      <div
        style={{
          height: "50vh",
          position: "relative",
          overflow: "hidden",
          background: "var(--panel)",
        }}
      >
        {project.image ? <img
          src={project.image}
          alt={project.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.4)",
          }}
        /> : <div aria-hidden="true" className="project-cover-art" style={{ background: `radial-gradient(circle at 70% 30%, ${project.cover}, #111 75%)` }}></div>}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, transparent 20%, rgba(9,9,9,0.95) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: "2rem",
            maxWidth: 1200,
            margin: "0 auto",
          }}
        >
          <div
            style={{
              maxWidth: 1200,
              display: "flex",
              flexWrap: "wrap",
              gap: "0.5rem",
              marginBottom: "1rem",
            }}
          >
            {project.techs.map((t) => (
              <Tag key={t} label={t} />
            ))}
          </div>
          <h1
            style={{
              fontFamily: "'Exo 2', sans-serif",
              fontWeight: 900,
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
              letterSpacing: "-0.03em",
              color: "var(--text)",
              lineHeight: 1,
            }}
          >
            {project.name}
            <span style={{ color: "#e63946" }}>.</span>
          </h1>
          <p
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: "1.1rem",
              color: "var(--muted)",
              marginTop: "0.5rem",
            }}
          >
            {project.tagline}
          </p>
        </div>
      </div>

      {/* Content */}
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "4rem 2rem",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 310px), 1fr))",
          gap: "4rem",
          alignItems: "start",
        }}
      >
        <div>
          <div style={{ marginBottom: "3rem" }}>
            <SectionLabel>Visão Geral</SectionLabel>
            <p
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: "1.05rem",
                color: "var(--muted)",
                lineHeight: 1.8,
              }}
            >
              {project.summary}
            </p>
          </div>

          <div style={{ marginBottom: "3rem" }}>
            <SectionLabel>Problema</SectionLabel>
            <p
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: "1rem",
                color: "var(--muted)",
                lineHeight: 1.8,
                borderLeft: "2px solid #e63946",
                paddingLeft: "1.25rem",
              }}
            >
              {project.problem}
            </p>
          </div>

          <div style={{ marginBottom: "3rem" }}>
            <SectionLabel>Solução</SectionLabel>
            <p
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: "1rem",
                color: "var(--muted)",
                lineHeight: 1.8,
              }}
            >
              {project.solution}
            </p>
          </div>

          <div>
            <SectionLabel>Funcionalidades</SectionLabel>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {project.features.map((f, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.75rem",
                  }}
                >
                  <span
                    style={{
                      color: "#e63946",
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.8rem",
                      marginTop: "2px",
                      flexShrink: 0,
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p
                    style={{
                      fontFamily: "'Outfit', sans-serif",
                      fontSize: "0.95rem",
                      color: "var(--muted)",
                      lineHeight: 1.6,
                    }}
                  >
                    {f}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div
          style={{
            background: "var(--panel)",
            border: "1px solid var(--line-subtle)",
            borderRadius: "10px",
            padding: "2rem",
            position: "sticky",
            top: 80,
          }}
        >
          <SectionLabel>{project.id === "manual-sobrevivencia-ceuma" ? "Stack técnico" : "Temas do projeto"}</SectionLabel>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.625rem",
            }}
          >
            {project.techs.map((tech) => (
              <div
                key={tech}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.625rem",
                  padding: "0.625rem 0",
                  borderBottom: "1px solid var(--line-subtle)",
                }}
              >
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "#e63946",
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.8rem",
                    color: "var(--muted)",
                  }}
                >
                  {tech}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        fontFamily: "'Exo 2', sans-serif",
        fontWeight: 700,
        fontSize: "1.1rem",
        color: "var(--text)",
        marginBottom: "1rem",
        display: "flex",
        alignItems: "center",
        gap: "0.625rem",
      }}
    >
      <span
        style={{
          display: "inline-block",
          width: 12,
          height: 2,
          background: "#e63946",
        }}
      />
      {children}
    </div>
  );
}

export function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--line-subtle)",
        padding: "2rem",
        textAlign: "center",
      }}
    >
      <p
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "0.75rem",
          color: "var(--muted-dark)",
          letterSpacing: "0.1em",
        }}
      >
        Art_<span style={{ color: "#e63946" }}>.</span> © {new Date().getFullYear()} · Arthur Gabriel França Sousa Silva
      </p>
    </footer>
  );
}

