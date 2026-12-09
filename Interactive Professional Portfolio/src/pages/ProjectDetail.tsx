import { useNavigate, useParams } from "react-router";
import { PROJECTS, ProjectPage, type ProjectId } from "../components/PortfolioContent";
export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = PROJECTS.find(item => item.id === id);
  if (!project) return <div className="not-found">Projeto não encontrado.</div>;
  return <ProjectPage project={project} onBack={() => navigate("/projetos")} key={id as ProjectId} />;
}
