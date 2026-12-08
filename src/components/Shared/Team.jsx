const Team = () => {
  const teams = [
    {
      department: "Engineering",
      members: [
        { name: "David Kim", role: "Senior Full-Stack Developer", expertise: "React, Node.js, AWS" },
        { name: "Emma Wilson", role: "Frontend Lead", expertise: "React, Next.js, TypeScript" },
        { name: "James Patel", role: "Backend Engineer", expertise: "Python, PostgreSQL, Redis" },
        { name: "Lisa Zhang", role: "Mobile Developer", expertise: "React Native, Swift" },
      ],
    },
    {
      department: "Design & Quality Assurance",
      members: [
        { name: "Sophia Lee", role: "Lead UI/UX Designer", expertise: "Figma, Design Systems" },
        { name: "Carlos Mendez", role: "Product Designer", expertise: "Product Strategy, UX" },
        { name: "Ryan Carter", role: "DevOps Engineer", expertise: "Kubernetes, CI/CD, AWS" },
        { name: "Priya Sharma", role: "QA Lead", expertise: "Automated Testing, Security" },
      ],
    },
  ];

  return (
    <section className="section-padding bg-white dark:bg-[#090e1a]">
      <div className="container-editorial">
        <div className="max-w-2xl mb-12">
          <p className="eyebrow mb-3">Team Directory</p>
          <h2 className="text-3xl font-semibold text-slate-950 dark:text-white tracking-tight">
            Specialists across every stage of product delivery.
          </h2>
        </div>

        <div className="space-y-12">
          {teams.map((team) => (
            <div key={team.department}>
              <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-blue-700 dark:text-blue-400 mb-5">
                {team.department}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {team.members.map((member) => (
                  <div
                    key={member.name}
                    className="bg-[#f8fafc] dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 rounded-lg p-5"
                  >
                    <h4 className="text-base font-semibold text-slate-950 dark:text-white mb-1">
                      {member.name}
                    </h4>
                    <p className="text-xs text-blue-700 dark:text-blue-400 font-medium mb-2">
                      {member.role}
                    </p>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {member.expertise}
                    </p>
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

export default Team;
