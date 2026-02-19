const ProjectCard = ({ project }) => {
  if (!project) return null;

  return (
    <div className="group relative overflow-hidden rounded-xl border border-white/10">

      <img
        src={project.image}
        className="h-60 md:h-72 w-full object-cover group-hover:scale-110 transition duration-700"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

      <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6">
        <h3 className="text-base md:text-lg text-white font-semibold">
          {project.name}
        </h3>
        <p className="text-xs md:text-sm text-gray-300">
          {project.city}
        </p>
      </div>

    </div>
  );
};

export default ProjectCard;
