import { useState } from "react";
import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

const Projects = () => {
  const [filter, setFilter] = useState("all");

  const filtered =
    filter === "all"
      ? projects
      : projects.filter(p => p.type === filter);

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">

      <SectionTitle title="Projects" />

      <div className="flex gap-4 justify-center mb-12">
        <button onClick={()=>setFilter("all")} className="border border-gold/20 px-6 py-2">All</button>
        <button onClick={()=>setFilter("ongoing")} className="border border-gold/20 px-6 py-2">Ongoing</button>
        <button onClick={()=>setFilter("completed")} className="border border-gold/20 px-6 py-2">Completed</button>
      </div>

      <motion.div layout className="grid md:grid-cols-3 gap-8">
        {filtered.map(p => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </motion.div>

    </div>
  );
};

export default Projects;
