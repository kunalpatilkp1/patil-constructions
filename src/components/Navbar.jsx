import { Link } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
  const [open,setOpen] = useState(false);

  return (
    <div className="fixed w-full top-0 z-50 bg-black/40 backdrop-blur border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex justify-between items-center">

        <Link to="/" className="text-lg md:text-xl font-semibold text-gold">
          Patil Constructions
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex gap-8 text-sm text-gray-200">
          <Link to="/">Home</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/services">Services</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/contact" className="text-gold">Contact</Link>
        </div>

        {/* Mobile button */}
        <button className="md:hidden text-white" onClick={()=>setOpen(!open)}>
          ☰
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-4 bg-black border-t border-white/10">
          <Link to="/" onClick={()=>setOpen(false)}>Home</Link>
          <Link to="/projects" onClick={()=>setOpen(false)}>Projects</Link>
          <Link to="/services" onClick={()=>setOpen(false)}>Services</Link>
          <Link to="/gallery" onClick={()=>setOpen(false)}>Gallery</Link>
          <Link to="/contact" onClick={()=>setOpen(false)} className="text-gold">Contact</Link>
        </div>
      )}
    </div>
  );
};

export default Navbar;
