import { useNavigate } from "react-router";
import { ProjetosSection } from "../components/PortfolioContent";

export default function Projects() {
  const navigate = useNavigate();
  return (
    <ProjetosSection
      onProjectOpen={(id) => navigate(`/projetos/${id}`)}
      onContact={() => navigate("/contato")}
    />
  );
}
