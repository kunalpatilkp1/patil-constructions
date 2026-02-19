const TestimonialCard = ({ name, text }) => {
  return (
    <div className="p-8 rounded-xl border border-white/10 bg-white/5">
      <p className="text-gray-300 leading-relaxed mb-6">
        {text}
      </p>
      <div className="text-gold font-semibold">
        {name}
      </div>
    </div>
  );
};

export default TestimonialCard;
