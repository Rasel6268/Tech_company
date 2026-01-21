const Team = () => {
  const teams = [
    {
      department: "Engineering",
      members: [
        { name: "John Doe", role: "Senior Backend Developer", expertise: "Node.js, Python" },
        { name: "Emma Wilson", role: "Frontend Lead", expertise: "React, TypeScript" },
        { name: "David Kim", role: "DevOps Engineer", expertise: "AWS, Kubernetes" },
        { name: "Lisa Wang", role: "Mobile Developer", expertise: "React Native, Swift" },
      ],
    },
    {
      department: "Design",
      members: [
        { name: "Sophia Lee", role: "UI/UX Designer", expertise: "Figma, Adobe XD" },
        { name: "Carlos Ruiz", role: "Product Designer", expertise: "User Research, Prototyping" },
      ],
    },
    {
      department: "AI/ML",
      members: [
        { name: "Dr. Raj Patel", role: "AI Research Lead", expertise: "Machine Learning, NLP" },
        { name: "Maria Garcia", role: "Data Scientist", expertise: "Python, TensorFlow" },
      ],
    },
    {
      department: "Quality Assurance",
      members: [
        { name: "Tom Chen", role: "QA Lead", expertise: "Automation Testing" },
        { name: "Anna Smith", role: "Test Engineer", expertise: "Manual Testing" },
      ],
    },
  ];

  return (
    <section className="py-20">
      <div className="w-11/12 mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Team</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Meet the talented professionals who make innovation happen
          </p>
        </div>

        {teams.map((team, index) => (
          <div key={index} className="mb-12">
            <h3 className="text-2xl font-bold text-cyan-400 mb-6">{team.department} Team</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.members.map((member, idx) => (
                <div key={idx} className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
                  <div className="w-16 h-16 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-full mb-4"></div>
                  <h4 className="text-lg font-bold text-white mb-1">{member.name}</h4>
                  <p className="text-gray-300 text-sm mb-2">{member.role}</p>
                  <p className="text-gray-400 text-xs">{member.expertise}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Team;