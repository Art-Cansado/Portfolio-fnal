import { useNavigate } from "react-router";
import { SkillsSection } from "../components/PortfolioContent";

export default function Skills() {
  const navigate = useNavigate();
  return <SkillsSection onNext={() => navigate("/projetos")} />;
}
