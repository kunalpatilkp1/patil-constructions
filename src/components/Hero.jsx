import heroImage from "../assets/images/hero1.jpg";

const Hero = () => {
  return (
    <div className="relative h-screen flex items-center justify-center text-center">

      <img
        src={heroImage}
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10 px-6">
        <h1 className="text-5xl md:text-6xl font-semibold text-gold mb-6">
          Where Quality Meets Trust
        </h1>

        <p className="text-gray-300 mb-8">
          Premium construction in Nashik & Pune
        </p>

        <button className="bg-gold text-black px-8 py-4 font-semibold">
          Explore Projects
        </button>
      </div>

    </div>
  );
};

export default Hero;
