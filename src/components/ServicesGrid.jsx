const ServicesGrid = () => {
  const services = [
    {
      title: "Web Development",
      description: "Custom web applications built with modern frameworks and scalable architectures.",
      icon: "🌐",
      features: ["React/Next.js", "Node.js/Express", "Responsive Design", "Performance Optimization"],
      color: "from-cyan-600 to-blue-600",
    },
    {
      title: "Mobile Apps",
      description: "Cross-platform mobile applications for iOS and Android.",
      icon: "📱",
      features: ["React Native", "Flutter", "Native iOS/Android", "App Store Deployment"],
      color: "from-purple-600 to-pink-600",
    },
    {
      title: "AI/ML Solutions",
      description: "Intelligent systems powered by machine learning and artificial intelligence.",
      icon: "🤖",
      features: ["Machine Learning", "Computer Vision", "NLP", "Predictive Analytics"],
      color: "from-green-600 to-emerald-600",
    },
    {
      title: "Cloud Services",
      description: "Scalable cloud infrastructure and DevOps solutions.",
      icon: "☁️",
      features: ["AWS/Azure/GCP", "Microservices", "Containerization", "CI/CD Pipelines"],
      color: "from-orange-600 to-red-600",
    },
    {
      title: "UI/UX Design",
      description: "User-centered design for exceptional digital experiences.",
      icon: "🎨",
      features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
      color: "from-yellow-600 to-amber-600",
    },
    {
      title: "Digital Transformation",
      description: "End-to-end digital transformation for modern businesses.",
      icon: "🚀",
      features: ["Strategy Consulting", "Legacy Modernization", "Process Automation", "Digital Innovation"],
      color: "from-indigo-600 to-purple-600",
    },
  ];

  return (
    <section className="py-20">
      <div className="w-11/12 mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Services</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Comprehensive digital solutions tailored to your business needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 hover:border-cyan-500/30 transition-all group">
              <div className={`w-14 h-14 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center text-2xl mb-6`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-gray-400 mb-4">{service.description}</p>
              <div className="space-y-2">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center">
                    <span className="w-2 h-2 bg-cyan-500 rounded-full mr-3"></span>
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
              <a href="#" className="inline-flex items-center text-cyan-400 mt-6 group-hover:text-cyan-300">
                Learn more
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;