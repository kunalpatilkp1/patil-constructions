import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle";
import { gallery } from "../data/gallery";

const Gallery = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">

      <SectionTitle title="Gallery" />

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="columns-1 md:columns-3 gap-6 space-y-6"
      >
        {gallery.map((img, i) => (
          <img
            key={i}
            src={img}
            className="w-full rounded-lg border border-gold/20"
          />
        ))}
      </motion.div>

    </div>
  );
};

export default Gallery;
