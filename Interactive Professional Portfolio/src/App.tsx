import { Route, Routes } from "react-router";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Contact from "./pages/Contact";
import GitHub from "./pages/GitHub";

export default function App() {
  return <Routes><Route element={<Layout />}>
    <Route index element={<Home />} />
    <Route path="sobre" element={<About />} />
    <Route path="skills" element={<Skills />} />
    <Route path="projetos" element={<Projects />} />
    <Route path="projetos/:id" element={<ProjectDetail />} />
    <Route path="contato" element={<Contact />} />
    <Route path="github" element={<GitHub />} />
    <Route path="*" element={<Home />} />
  </Route></Routes>;
}
