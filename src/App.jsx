import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router";
import Nav from "./components/Nav.jsx";
import Footer from "./components/Footer.jsx";
import CommandMenu from "./components/CommandMenu.jsx";
import Home from "./pages/Home.jsx";
import Projects from "./pages/Projects.jsx";
import Project from "./pages/Project.jsx";
import Experience from "./pages/Experience.jsx";
import Stack from "./pages/Stack.jsx";
import About from "./pages/About.jsx";
import NotFound from "./pages/NotFound.jsx";

// Add a page: create it in src/pages, add a <Route> here and a link in components/Nav.jsx.
export default function App() {
  const { pathname } = useLocation();
  const [menu, setMenu] = useState(false);

  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setMenu((m) => !m); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <Nav onMenu={() => setMenu(true)} />
      <main className={`page${pathname === "/" ? "" : " sky grain"}`} key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<Project />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/stack" element={<Stack />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer onMenu={() => setMenu(true)} />
      {menu && <CommandMenu onClose={() => setMenu(false)} />}
    </>
  );
}
