import { projects } from "../data/projects.js";
import ProjectCard from "../components/ProjectCard.jsx";
import { PageHead } from "./shared.jsx";

export default function Projects() {
  return (
    <>
      <PageHead
        title="Things I've"
        accent="built"
        lede="From LLM agents that check their own reasoning to GPU joins and storage that survives failing nodes. Hover a card to see it run."
      />
      <section className="wrap grid2">
        {projects.map((p, i) => <ProjectCard key={p.id} p={p} full style={{ "--i": i + 1 }} />)}
      </section>
    </>
  );
}
