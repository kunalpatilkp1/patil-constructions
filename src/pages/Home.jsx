import SEO from "../components/SEO";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import SectionTitle from "../components/SectionTitle";
import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import { testimonials } from "../data/testimonials";
import TestimonialCard from "../components/TestimonialCard";

const Home = () => {
  return (
    <div>

      <SEO
        title="Patil Constructions — Luxury Builders Nashik Pune"
        description="Premium construction company delivering modern homes and commercial projects in Nashik and Pune."
      />

      <Hero />
      <Stats />

      <div className="section">
        <SectionTitle title="Featured Projects" />

        <div className="grid md:grid-cols-3 gap-8">
          {projects.slice(0,3).map(p => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>

      <div className="section">
        <SectionTitle title="Testimonials" />

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map(t => (
            <TestimonialCard key={t.id} name={t.name} text={t.text}/>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Home;
