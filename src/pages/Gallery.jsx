import SectionTitle from "../components/SectionTitle";
import { gallery } from "../data/gallery";

const Gallery = () => {
  return (
    <div className="section">

      <SectionTitle title="Gallery" />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {gallery.map((img,i)=>(
          <img key={i} src={img} className="w-full h-60 object-cover rounded-lg border border-white/10"/>
        ))}
      </div>

    </div>
  );
};

export default Gallery;
