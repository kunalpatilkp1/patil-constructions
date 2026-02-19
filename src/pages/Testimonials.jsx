import SectionTitle from "../components/SectionTitle";
import { testimonials } from "../data/testimonials";
import TestimonialCard from "../components/TestimonialCard";

const Testimonials = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <SectionTitle title="Testimonials" />

      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map(t => (
          <TestimonialCard key={t.id} name={t.name} text={t.text} />
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
