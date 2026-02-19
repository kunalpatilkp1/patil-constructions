const Stats = () => {
  const items = [
    { value:"12+", label:"Years Experience" },
    { value:"48", label:"Projects Completed" },
    { value:"320+", label:"Happy Clients" }
  ];

  return (
    <div className="border-y border-white/10">
      <div className="section grid grid-cols-1 md:grid-cols-3 text-center gap-10 md:gap-12">
        {items.map((s,i)=>(
          <div key={i}>
            <div className="text-3xl md:text-4xl text-gold font-semibold">{s.value}</div>
            <div className="text-gray-400 mt-2 text-sm md:text-base">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stats;
