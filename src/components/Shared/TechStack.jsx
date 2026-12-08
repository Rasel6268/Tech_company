const TechStack = () => {
  const technologies = {
    Frontend: [
      { name: "React", level: "Core" },
      { name: "Next.js", level: "Core" },
      { name: "TypeScript", level: "Core" },
      { name: "Vue.js", level: "Production" },
    ],
    Backend: [
      { name: "Node.js", level: "Core" },
      { name: "Python", level: "Core" },
      { name: "Go", level: "Production" },
      { name: "Java / Spring", level: "Production" },
    ],
    Databases: [
      { name: "PostgreSQL", level: "Core" },
      { name: "Redis", level: "Core" },
      { name: "MongoDB", level: "Production" },
      { name: "MySQL", level: "Production" },
    ],
    "Cloud & DevOps": [
      { name: "AWS", level: "Core" },
      { name: "Docker", level: "Core" },
      { name: "Kubernetes", level: "Core" },
      { name: "Terraform", level: "Production" },
    ],
    "AI & Data": [
      { name: "LLM & RAG", level: "Core" },
      { name: "PyTorch", level: "Production" },
      { name: "TensorFlow", level: "Production" },
      { name: "Vector Search", level: "Core" },
    ],
    Mobile: [
      { name: "React Native", level: "Core" },
      { name: "Flutter", level: "Production" },
      { name: "Swift (iOS)", level: "Production" },
      { name: "Kotlin (Android)", level: "Production" },
    ],
  };

  return (
    <section className="section-padding bg-white dark:bg-[#090e1a] border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="container-editorial">
        <div className="max-w-2xl mb-12">
          <p className="eyebrow mb-3">Proficiency Matrix</p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-slate-950 dark:text-white tracking-[-0.025em] leading-[1.15]">
            Depth across the full production stack.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(technologies).map(([category, techs]) => (
            <div
              key={category}
              className="bg-[#f8fafc] dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 rounded-lg p-6"
            >
              <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-blue-700 dark:text-blue-400 mb-5">
                {category}
              </h3>
              <ul className="divide-y divide-slate-200/80 dark:divide-slate-800">
                {techs.map((tech) => (
                  <li
                    key={tech.name}
                    className="py-3 first:pt-0 last:pb-0 flex items-center justify-between text-sm"
                  >
                    <span className="font-medium text-slate-900 dark:text-slate-100">
                      {tech.name}
                    </span>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {tech.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
