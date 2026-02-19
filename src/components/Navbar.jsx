import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="fixed w-full top-0 z-50 bg-black/40 backdrop-blur border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <Link to="/" className="text-xl font-semibold text-gold">
          Patil Constructions
        </Link>

        <div className="hidden md:flex gap-8 text-sm text-gray-200">
          <Link to="/">Home</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/services">Services</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/contact" className="text-gold">Contact</Link>
        </div>

      </div>
    </div>
  );
};

export default Navbar;
