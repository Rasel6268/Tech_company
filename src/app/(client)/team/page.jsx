"use client";
import React, { useState, useEffect } from "react";
import { FaLinkedin, FaTwitter, FaGithub, FaEnvelope, FaQuoteLeft, FaCrown, FaChevronDown } from "react-icons/fa";

const TeamPage = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [hoveredMember, setHoveredMember] = useState(null);
  const [expandedTeams, setExpandedTeams] = useState({});
  const [glowingLines, setGlowingLines] = useState([]);

  const leadershipTeam = [
    {
      id: 1,
      name: "Alex Morgan",
      role: "CEO & Founder",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      bio: "15+ years in tech industry, passionate about innovation and digital transformation.",
      social: {
        linkedin: "https://linkedin.com",
        twitter: "https://twitter.com",
        email: "alex@example.com"
      },
      expertise: ["Strategy", "Leadership", "AI/ML"],
      color: "from-cyan-500 to-blue-600",
      reportsTo: null,
      connectsTo: [2, 3],
      level: 0
    },
    {
      id: 2,
      name: "Sarah Chen",
      role: "Chief Technology Officer",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      bio: "Expert in scalable architecture and emerging technologies with 12+ years experience.",
      social: {
        linkedin: "https://linkedin.com",
        github: "https://github.com",
        email: "sarah@example.com"
      },
      expertise: ["Cloud Architecture", "DevOps", "Security"],
      color: "from-blue-500 to-purple-600",
      reportsTo: 1,
      connectsTo: [4, 5, 6, 7, 8],
      level: 1,
      department: "development"
    },
    {
      id: 3,
      name: "Michael Rodriguez",
      role: "Head of Engineering",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      bio: "Specializes in building high-performance teams and complex systems architecture.",
      social: {
        linkedin: "https://linkedin.com",
        github: "https://github.com",
        email: "michael@example.com"
      },
      expertise: ["System Design", "Team Leadership", "Agile"],
      color: "from-purple-500 to-pink-600",
      reportsTo: 1,
      connectsTo: [9, 10, 11],
      level: 1,
      department: "design-qa"
    }
  ];

  const developmentTeam = {
    title: "Development Team",
    lead: "Sarah Chen (CTO)",
    color: "from-blue-500/20 to-purple-500/20",
    borderColor: "border-blue-500/30",
    iconColor: "text-blue-400",
    members: [
      {
        id: 4,
        name: "David Kim",
        role: "Senior Full-Stack Developer",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        bio: "Expert in React, Node.js, and microservices architecture.",
        social: {
          linkedin: "https://linkedin.com",
          github: "https://github.com",
          email: "david@example.com"
        },
        expertise: ["React", "Node.js", "AWS", "TypeScript"],
        color: "from-green-500 to-emerald-600",
        reportsTo: 2
      },
      {
        id: 5,
        name: "Emma Wilson",
        role: "Frontend Lead",
        image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        bio: "Passionate about UI/UX and creating beautiful web applications.",
        social: {
          linkedin: "https://linkedin.com",
          github: "https://github.com",
          email: "emma@example.com"
        },
        expertise: ["React", "Next.js", "UI/UX", "Animation"],
        color: "from-pink-500 to-rose-600",
        reportsTo: 2
      },
      {
        id: 6,
        name: "James Patel",
        role: "Backend Engineer",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        bio: "Specializes in scalable backend systems and API design.",
        social: {
          linkedin: "https://linkedin.com",
          github: "https://github.com",
          email: "james@example.com"
        },
        expertise: ["Python", "Django", "PostgreSQL", "Redis"],
        color: "from-orange-500 to-red-600",
        reportsTo: 2
      },
      {
        id: 7,
        name: "Lisa Zhang",
        role: "Mobile Developer",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        bio: "Creates seamless mobile experiences across iOS and Android.",
        social: {
          linkedin: "https://linkedin.com",
          github: "https://github.com",
          email: "lisa@example.com"
        },
        expertise: ["React Native", "Swift", "Android", "Firebase"],
        color: "from-indigo-500 to-blue-600",
        reportsTo: 2
      },
      {
        id: 8,
        name: "Ryan Carter",
        role: "DevOps Engineer",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        bio: "Ensures smooth deployments and robust infrastructure.",
        social: {
          linkedin: "https://linkedin.com",
          github: "https://github.com",
          email: "ryan@example.com"
        },
        expertise: ["Kubernetes", "Docker", "CI/CD", "AWS"],
        color: "from-cyan-500 to-teal-600",
        reportsTo: 2
      }
    ]
  };

  const designTeam = {
    title: "Design & UX Team",
    lead: "Michael Rodriguez",
    color: "from-purple-500/20 to-pink-500/20",
    borderColor: "border-purple-500/30",
    iconColor: "text-purple-400",
    members: [
      {
        id: 9,
        name: "Sophia Lee",
        role: "Lead UI/UX Designer",
        image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        bio: "Creates intuitive and beautiful user experiences.",
        social: {
          linkedin: "https://linkedin.com",
          twitter: "https://twitter.com",
          email: "sophia@example.com"
        },
        expertise: ["Figma", "User Research", "Prototyping", "Design Systems"],
        color: "from-violet-500 to-purple-600",
        reportsTo: 3
      },
      {
        id: 10,
        name: "Carlos Mendez",
        role: "Product Designer",
        image: "https://images.unsplash.com/photo-1507591064344-4c6ce005-128?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        bio: "Focuses on user-centric design and product strategy.",
        social: {
          linkedin: "https://linkedin.com",
          twitter: "https://twitter.com",
          email: "carlos@example.com"
        },
        expertise: ["Product Strategy", "UX Design", "User Testing"],
        color: "from-amber-500 to-orange-600",
        reportsTo: 3
      }
    ]
  };

  const qaTeam = {
    title: "Quality Assurance",
    lead: "Michael Rodriguez",
    color: "from-emerald-500/20 to-green-500/20",
    borderColor: "border-emerald-500/30",
    iconColor: "text-emerald-400",
    members: [
      {
        id: 11,
        name: "Priya Sharma",
        role: "QA Lead",
        image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        bio: "Ensures software quality and reliability.",
        social: {
          linkedin: "https://linkedin.com",
          email: "priya@example.com"
        },
        expertise: ["Automated Testing", "Performance Testing", "Security Testing"],
        color: "from-emerald-500 to-green-600",
        reportsTo: 3
      }
    ]
  };

  const filters = [
    { id: "all", label: "All Teams", count: 11 },
    { id: "development", label: "Development", count: 5 },
    { id: "design", label: "Design", count: 2 },
    { id: "qa", label: "Quality Assurance", count: 1 }
  ];

  const allTeams = [developmentTeam, designTeam, qaTeam];

  useEffect(() => {
    // Initialize all teams as expanded
    const initialExpanded = {};
    allTeams.forEach(team => {
      initialExpanded[team.title] = true;
    });
    setExpandedTeams(initialExpanded);
  }, []);

  const toggleTeam = (teamTitle) => {
    setExpandedTeams(prev => ({
      ...prev,
      [teamTitle]: !prev[teamTitle]
    }));
  };

  const getAllMembers = () => {
    return [
      ...leadershipTeam,
      ...developmentTeam.members,
      ...designTeam.members,
      ...qaTeam.members
    ];
  };

  const ConnectionLine = ({ fromId, toId }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
      const timer = setTimeout(() => setIsVisible(true), 500);
      return () => clearTimeout(timer);
    }, []);

    const getColor = (level) => {
      switch(level) {
        case 0: return "cyan";
        case 1: return "blue";
        default: return "purple";
      }
    };

    return (
      <div className={`absolute transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <div className={`relative h-0.5 bg-gradient-to-r from-${getColor(fromId)}-500 to-${getColor(toId)}-500 animate-pulse`}>
          <div className={`absolute -top-1 w-2 h-2 rounded-full bg-${getColor(toId)}-500 animate-ping`}></div>
        </div>
      </div>
    );
  };

  const LeadershipCard = ({ member }) => (
    <div 
      className="relative group"
      onMouseEnter={() => setHoveredMember(member.id)}
      onMouseLeave={() => setHoveredMember(null)}
    >
      {/* Connection lines placeholder */}
      <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-0.5 h-12 bg-linear-to-b from-cyan-500 to-blue-500 opacity-50"></div>
      
      <div className={`relative bg-linear-to-br ${member.color} p-0.5 rounded-2xl backdrop-blur-sm`}>
        <div className="relative bg-gray-900 rounded-2xl p-6">
          {/* Crown for CEO */}
          {member.level === 0 && (
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <div className="bg-linear-to-r from-yellow-400 to-amber-500 p-2 rounded-full">
                <FaCrown className="w-4 h-4 text-gray-900" />
              </div>
            </div>
          )}
          
          <div className="flex flex-col items-center text-center">
            <div className="relative mb-4">
              <div className={`absolute inset-0 bg-linear-to-br ${member.color} rounded-full opacity-30 blur`}></div>
              <img
                src={member.image}
                alt={member.name}
                className="w-40 h-40 object-cover border-4 border-gray-800 relative z-10"
              />
              {member.level === 0 && (
                <div className="absolute -bottom-2 -right-2 bg-linear-to-r from-cyan-600 to-blue-600 rounded-full p-2">
                  <span className="text-xs font-bold text-white">CEO</span>
                </div>
              )}
            </div>
            
            <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
            <p className="text-cyan-400 font-medium mb-3">{member.role}</p>
            <p className="text-gray-400 text-sm mb-4">{member.bio}</p>
            
            <div className="flex flex-wrap gap-2 justify-center mb-4">
              {member.expertise.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-gray-800 text-gray-300 text-xs font-medium rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
            
            {/* Social Links */}
            <div className={`flex gap-3 transition-all duration-300 ${
              hoveredMember === member.id ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
            }`}>
              {member.social.linkedin && (
                <a href={member.social.linkedin} className="text-gray-400 hover:text-cyan-400 transition-colors">
                  <FaLinkedin className="w-5 h-5" />
                </a>
              )}
              {member.social.twitter && (
                <a href={member.social.twitter} className="text-gray-400 hover:text-blue-400 transition-colors">
                  <FaTwitter className="w-5 h-5" />
                </a>
              )}
              {member.social.github && (
                <a href={member.social.github} className="text-gray-400 hover:text-white transition-colors">
                  <FaGithub className="w-5 h-5" />
                </a>
              )}
              {member.social.email && (
                <a href={`mailto:${member.social.email}`} className="text-gray-400 hover:text-red-400 transition-colors">
                  <FaEnvelope className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const TeamSection = ({ team }) => (
    <div className="mb-12">
      <div 
        className={`sticky top-4 z-10 bg-gradient-to-r ${team.color} backdrop-blur-sm border ${team.borderColor} rounded-xl p-4 mb-6 cursor-pointer transition-all duration-300 hover:scale-[1.02]`}
        onClick={() => toggleTeam(team.title)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-lg bg-gray-900/50 ${team.iconColor}`}>
              <span className="text-lg font-bold">{team.members.length}</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">{team.title}</h3>
              <p className="text-gray-300 text-sm">Reports to: {team.lead}</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-gray-300 text-sm">{team.members.length} members</span>
            <FaChevronDown className={`text-white transition-transform duration-300 ${expandedTeams[team.title] ? 'rotate-180' : ''}`} />
          </div>
        </div>
      </div>

      {expandedTeams[team.title] && (
        <div className="relative">
          {/* Connection lines from leadership to team */}
          <div className="absolute left-1/2 top-0 w-0.5 h-8 bg-linear-to-b from-blue-500/50 to-transparent"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {team.members.map((member) => (
              <div 
                key={member.id}
                className="relative group"
                onMouseEnter={() => setHoveredMember(member.id)}
                onMouseLeave={() => setHoveredMember(null)}
              >
                <div className={`bg-linear-to-br ${member.color} p-0.5 rounded-xl backdrop-blur-sm transition-all duration-300 group-hover:scale-[1.02]`}>
                  <div className="bg-gray-900 rounded-xl p-4">
                    <div className="flex items-start space-x-4">
                      <div className="relative shrink-0">
                        <div className={`absolute inset-0 bg-linear-to-br ${member.color} rounded-full opacity-30 blur`}></div>
                        <img
                          src={member.image}
                          alt={member.name}
                          className="w-16 h-16 rounded-full object-cover border-2 border-gray-800 relative z-10"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-white text-sm">{member.name}</h4>
                        <p className="text-cyan-400 text-xs mb-2">{member.role}</p>
                        <div className="flex flex-wrap gap-1 mb-2">
                          {member.expertise.slice(0, 2).map((skill, index) => (
                            <span
                              key={index}
                              className="px-2 py-0.5 bg-gray-800 text-gray-300 text-xs rounded-full"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                        <div className={`flex gap-2 transition-all duration-300 ${
                          hoveredMember === member.id ? 'opacity-100' : 'opacity-0'
                        }`}>
                          {member.social.linkedin && (
                            <a href={member.social.linkedin} className="text-gray-400 hover:text-cyan-400">
                              <FaLinkedin className="w-3 h-3" />
                            </a>
                          )}
                          {member.social.email && (
                            <a href={`mailto:${member.social.email}`} className="text-gray-400 hover:text-red-400">
                              <FaEnvelope className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Individual connection line */}
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-0.5 h-3 bg-linear-to-b from-blue-500/50 to-transparent"></div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-900 pt-20 pb-32">
      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>

      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(90deg, #06b6d4 1px, transparent 1px),
                             linear-gradient(180deg, #06b6d4 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}></div>
        </div>
        
        {/* Animated orbs */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-linear-to-br from-cyan-500/10 to-blue-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-linear-to-br from-purple-500/10 to-pink-600/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        
        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-500/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          ></div>
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <div className="inline-flex items-center space-x-2 mb-4">
            <div className="w-3 h-0.5 bg-cyan-400"></div>
            <span className="text-cyan-400 font-semibold tracking-wider text-sm uppercase">
              Leadership & Team Structure
            </span>
            <div className="w-3 h-0.5 bg-cyan-400"></div>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Executive Leadership
            <span className="text-cyan-400 block mt-2">& Teams</span>
          </h1>
          
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Meet our leadership team and explore the talented groups they oversee. 
            Each team connects directly to their respective leaders.
          </p>
        </div>

        {/* Leadership Section */}
        <div className="relative mb-20">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
              Executive Leadership
            </h2>
            <p className="text-gray-400">The visionaries guiding our company's direction</p>
          </div>

          {/* Main connection line from CEO */}
          <div className="absolute left-1/2 top-full transform -translate-x-1/2 w-0.5 h-16 bg-gradient-to-b from-cyan-500 via-blue-500 to-purple-500 opacity-50"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {leadershipTeam.map((member, index) => (
              <div key={member.id} className={`relative ${index === 0 ? 'md:col-span-3 md:w-1/2 md:mx-auto' : ''}`}>
                <LeadershipCard member={member} />
                
                {/* Connection lines from CEO to CTO and Head of Eng */}
                {member.level === 0 && (
                  <>
                    <div className="absolute top-full left-1/4 w-1/2 h-8 border-t border-x border-cyan-500/30 rounded-t-lg opacity-50"></div>
                    <div className="absolute top-full left-1/4 transform -translate-x-1/2 w-0.5 h-8 bg-gradient-to-b from-cyan-500 to-blue-500 opacity-50"></div>
                    <div className="absolute top-full left-3/4 transform -translate-x-1/2 w-0.5 h-8 bg-gradient-to-b from-cyan-500 to-purple-500 opacity-50"></div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Teams Section */}
        <div className="mt-32">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
              Departments & Teams
            </h2>
            <p className="text-gray-400">Click on team headers to expand/collapse</p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all flex items-center space-x-2 ${
                  activeFilter === filter.id
                    ? "bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-500/20"
                    : "bg-gray-800/50 backdrop-blur-sm border border-gray-700 text-gray-300 hover:border-cyan-500/50 hover:text-white"
                }`}
              >
                <span>{filter.label}</span>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  activeFilter === filter.id
                    ? "bg-white/20"
                    : "bg-gray-700/50"
                }`}>
                  {filter.count}
                </span>
              </button>
            ))}
          </div>

          {/* Teams Display */}
          <div className="space-y-8">
            {allTeams.map((team) => (
              (activeFilter === "all" || activeFilter === team.title.toLowerCase().split(' ')[0]) && (
                <TeamSection key={team.title} team={team} />
              )
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-gray-800/30 to-gray-900/30 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 md:p-12 text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Join Our Growing Family
            </h3>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              We're always looking for talented individuals to join our teams. 
              Explore opportunities to work with our leadership and contribute to exciting projects.
            </p>
            <button className="px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold rounded-lg hover:from-cyan-700 hover:to-blue-700 transition-all shadow-lg shadow-cyan-500/20 flex items-center justify-center mx-auto group">
              <span>View Career Opportunities</span>
              <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamPage;