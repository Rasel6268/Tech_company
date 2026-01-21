const TechStack = () => {
  const technologies = {
    "Frontend": [
      { name: "React", icon: "⚛️", level: "Expert" },
      { name: "Next.js", icon: "▲", level: "Expert" },
      { name: "Vue.js", icon: "🟢", level: "Advanced" },
      { name: "TypeScript", icon: "TS", level: "Expert" },
    ],
    "Backend": [
      { name: "Node.js", icon: "⬢", level: "Expert" },
      { name: "Python", icon: "🐍", level: "Expert" },
      { name: "Java", icon: "☕", level: "Advanced" },
      { name: "Go", icon: "🐹", level: "Intermediate" },
    ],
    "Databases": [
      { name: "MongoDB", icon: "🍃", level: "Expert" },
      { name: "PostgreSQL", icon: "🐘", level: "Expert" },
      { name: "Redis", icon: "🗝️", level: "Advanced" },
      { name: "MySQL", icon: "🐬", level: "Advanced" },
    ],
    "Cloud & DevOps": [
      { name: "AWS", icon: "☁️", level: "Expert" },
      { name: "Docker", icon: "🐳", level: "Expert" },
      { name: "Kubernetes", icon: "⚓", level: "Advanced" },
      { name: "Terraform", icon: "🏗️", level: "Intermediate" },
    ],
    "AI/ML": [
      { name: "TensorFlow", icon: "🧠", level: "Advanced" },
      { name: "PyTorch", icon: "🔥", level: "Advanced" },
      { name: "OpenAI", icon: "🤖", level: "Intermediate" },
      { name: "Computer Vision", icon: "👁️", level: "Advanced" },
    ],
    "Mobile": [
      { name: "React Native", icon: "📱", level: "Expert" },
      { name: "Flutter", icon: "🎯", level: "Advanced" },
      { name: "Swift", icon: "🕊️", level: "Intermediate" },
      { name: "Kotlin", icon: "🟣", level: "Intermediate" },
    ],
  };

  return (
    <section className="py-20 bg-gray-900">
      <div className="w-11/12 mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Technology Stack</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Cutting-edge technologies powering our solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(technologies).map(([category, techs]) => (
            <div key={category} className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-bold text-cyan-400 mb-6">{category}</h3>
              <div className="space-y-4">
                {techs.map((tech) => (
                  <div key={tech.name} className="flex items-center justify-between bg-gray-900/50 p-3 rounded-lg">
                    <div className="flex items-center">
                      <span className="text-2xl mr-3">{tech.icon}</span>
                      <span className="text-white font-medium">{tech.name}</span>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      tech.level === 'Expert' ? 'bg-green-900/30 text-green-400' :
                      tech.level === 'Advanced' ? 'bg-blue-900/30 text-blue-400' :
                      'bg-yellow-900/30 text-yellow-400'
                    }`}>
                      {tech.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;