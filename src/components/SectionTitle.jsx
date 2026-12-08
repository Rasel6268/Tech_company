const SectionTitle = ({ title, subtitle, centered = false }) => {
  return (
    <div
      className={`mb-12 ${
        centered ? "text-center max-w-2xl mx-auto" : "max-w-2xl"
      }`}
    >
      {subtitle && <p className="eyebrow mb-3">{subtitle}</p>}
      <h2 className="heading-section text-slate-950 dark:text-white">
        {title}
      </h2>
    </div>
  );
};

export default SectionTitle;
