import { useNavigate } from "react-router";
import { SobreSection } from "../components/PortfolioContent";

export default function About() {
  const navigate = useNavigate();
  return <SobreSection onNext={() => navigate("/skills")} />;
}
