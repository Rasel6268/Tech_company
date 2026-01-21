const SectionTitle = ({ title, subtitle, centered = false }) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <div className="inline-flex items-center space-x-2 mb-4">
        <div className="w-6 h-0.5 bg-cyan-400"></div>
        <span className="text-cyan-400 font-semibold tracking-wider text-sm uppercase">
          {subtitle}
        </span>
        <div className="w-6 h-0.5 bg-cyan-400"></div>
      </div>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
        {title}
      </h2>
    </div>
  );
};

export default SectionTitle;