const CTA = ({ title, description, buttonText = "Get Started", buttonLink = "/contact" }) => {
  return (
    <div className="bg-linear-to-r from-cyan-900/30 to-blue-900/30 backdrop-blur-sm rounded-2xl p-8 md:p-12">
      <div className="max-w-3xl mx-auto text-center">
        <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
          {title}
        </h3>
        <p className="text-gray-300 mb-8">
          {description}
        </p>
        <a
          href={buttonLink}
          className="inline-flex items-center px-8 py-3 bg-cyan-600 text-white font-semibold rounded-lg hover:bg-cyan-700 transition-colors"
        >
          {buttonText}
          <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>
    </div>
  );
};

export default CTA;