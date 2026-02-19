import heroImage from "../assets/images/hero1.jpg";

const Hero = () => {
  return (
    <div className="relative min-h-[90vh] flex items-center justify-center text-center px-4">

      <img
        src={heroImage}
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10 max-w-2xl">
        <h1 className="text-3xl md:text-5xl font-semibold text-gold mb-4 md:mb-6">
          Where Quality Meets Trust
        </h1>

        <p className="text-gray-300 mb-6 md:mb-8 text-sm md:text-base">
          Premium construction in Nashik & Pune
        </p>

        <button className="bg-gold text-black px-6 md:px-8 py-3 md:py-4 text-sm md:text-base font-semibold">
          Explore Projects
        </button>
      </div>

    </div>
  );
};

export default Hero;
