import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

const Completed = () => {
  const list = projects.filter(p => p.type === "completed");

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <SectionTitle title="Completed Projects" />

      <div className="grid md:grid-cols-3 gap-8">
        {list.map(p => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </div>
  );
};

export default Completed;
