import { projects } from "../data/projects.js";
import ProjectCard from "../components/ProjectCard.jsx";
import { PageHead } from "./shared.jsx";

export default function Projects() {
  return (
    <>
      <PageHead
        title="Things I've"
        accent="built"
        lede="Mostly systems I wanted to understand from the inside: storage that survives failures, consensus, GPU query execution and agents. Hover a card to see it run."
      />
      <section className="wrap grid2">
        {projects.map((p, i) => <ProjectCard key={p.id} p={p} full style={{ "--i": i + 1 }} />)}
      </section>
    </>
  );
}
