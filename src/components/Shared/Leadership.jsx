import Image from "next/image";

const Leadership = () => {
  const leaders = [
    {
      name: "Alex Morgan",
      position: "CEO & Founder",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      bio: "20+ years in software development. Passionate about AI and digital transformation.",
      linkedin: "#",
      twitter: "#",
    },
    {
      name: "Sarah Chen",
      position: "CTO",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      bio: "Expert in cloud architecture and scalable systems. Former Google engineer.",
      linkedin: "#",
      twitter: "#",
    },
    {
      name: "Michael Rodriguez",
      position: "Head of Engineering",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      bio: "Specializes in DevOps and enterprise solutions. Leads our technical team.",
      linkedin: "#",
      twitter: "#",
    },
    {
      name: "Priya Sharma",
      position: "Head of Product",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      bio: "Product strategy expert with background in UX/UI design and market research.",
      linkedin: "#",
      twitter: "#",
    },
  ];

  return (
    <section className="py-20 bg-gray-900">
      <div className="w-11/12 mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Leadership Team</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Meet the visionaries driving innovation and excellence at DevForge
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {leaders.map((leader, index) => (
            <div key={index} className="bg-gray-800 rounded-xl overflow-hidden hover:transform hover:-translate-y-2 transition-all duration-300">
              <div className="h-64 overflow-hidden">
                <div className="h-full w-full bg-gray-700"></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white">{leader.name}</h3>
                <p className="text-cyan-400 mb-3">{leader.position}</p>
                <p className="text-gray-400 text-sm mb-4">{leader.bio}</p>
                <div className="flex space-x-3">
                  <a href={leader.linkedin} className="text-gray-400 hover:text-cyan-400">
                    <span className="sr-only">LinkedIn</span>
                    LinkedIn
                  </a>
                  <a href={leader.twitter} className="text-gray-400 hover:text-cyan-400">
                    <span className="sr-only">Twitter</span>
                    Twitter
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Leadership;