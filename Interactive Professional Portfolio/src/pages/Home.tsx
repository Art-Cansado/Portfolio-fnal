import { useNavigate } from "react-router";
import { HomeSection } from "../components/PortfolioContent";

export default function Home() {
  const navigate = useNavigate();
  return <HomeSection onNav={section => navigate(section === "home" ? "/" : `/${section}`)} />;
}
