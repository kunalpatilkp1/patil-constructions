import SectionTitle from "../components/SectionTitle";
import { services } from "../data/services";

const Services = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <SectionTitle title="Services" />

      <div className="grid md:grid-cols-2 gap-6">
        {services.map((s,i)=>(
          <div key={i} className="border border-gold/20 p-6">
            {s}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
