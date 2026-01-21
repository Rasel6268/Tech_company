"use client";
import React, { useState } from "react";
import { FaLinkedin, FaTwitter, FaGithub, FaEnvelope, FaQuoteLeft } from "react-icons/fa";
import { MdKeyboardArrowRight } from "react-icons/md";

const TeamPage = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [hoveredMember, setHoveredMember] = useState(null);

  const teamMembers = {
    leadership: [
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
        color: "from-cyan-500 to-blue-600"
      },
      {
        id: 2,
        name: "Sarah Chen",
        role: "CTO",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        bio: "Expert in scalable architecture and emerging technologies with 12+ years experience.",
        social: {
          linkedin: "https://linkedin.com",
          github: "https://github.com",
          email: "sarah@example.com"
        },
        expertise: ["Cloud Architecture", "DevOps", "Security"],
        color: "from-blue-500 to-purple-600"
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
        color: "from-purple-500 to-pink-600"
      }
    ],
    developers: [
      {
        id: 4,
        name: "David Kim",
        role: "Senior Full-Stack Developer",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        bio: "Expert in React, Node.js, and microservices architecture. Loves solving complex problems.",
        social: {
          linkedin: "https://linkedin.com",
          github: "https://github.com",
          email: "david@example.com"
        },
        expertise: ["React", "Node.js", "AWS", "TypeScript"],
        color: "from-green-500 to-emerald-600"
      },
      {
        id: 5,
        name: "Emma Wilson",
        role: "Frontend Lead",
        image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        bio: "Passionate about UI/UX and creating beautiful, performant web applications.",
        social: {
          linkedin: "https://linkedin.com",
          github: "https://github.com",
          email: "emma@example.com"
        },
        expertise: ["React", "Next.js", "UI/UX", "Animation"],
        color: "from-pink-500 to-rose-600"
      },
      {
        id: 6,
        name: "James Patel",
        role: "Backend Engineer",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        bio: "Specializes in scalable backend systems, databases, and API design.",
        social: {
          linkedin: "https://linkedin.com",
          github: "https://github.com",
          email: "james@example.com"
        },
        expertise: ["Python", "Django", "PostgreSQL", "Redis"],
        color: "from-orange-500 to-red-600"
      },
      {
        id: 7,
        name: "Lisa Zhang",
        role: "Mobile Developer",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        bio: "Creates seamless mobile experiences across iOS and Android platforms.",
        social: {
          linkedin: "https://linkedin.com",
          github: "https://github.com",
          email: "lisa@example.com"
        },
        expertise: ["React Native", "Swift", "Android", "Firebase"],
        color: "from-indigo-500 to-blue-600"
      },
      {
        id: 8,
        name: "Ryan Carter",
        role: "DevOps Engineer",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        bio: "Ensures smooth deployments and robust infrastructure for all projects.",
        social: {
          linkedin: "https://linkedin.com",
          github: "https://github.com",
          email: "ryan@example.com"
        },
        expertise: ["Kubernetes", "Docker", "CI/CD", "AWS"],
        color: "from-cyan-500 to-teal-600"
      }
    ],
    design: [
      {
        id: 9,
        name: "Sophia Lee",
        role: "Lead UI/UX Designer",
        image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        bio: "Creates intuitive and beautiful user experiences that drive engagement.",
        social: {
          linkedin: "https://linkedin.com",
          twitter: "https://twitter.com",
          email: "sophia@example.com"
        },
        expertise: ["Figma", "User Research", "Prototyping", "Design Systems"],
        color: "from-violet-500 to-purple-600"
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
        color: "from-amber-500 to-orange-600"
      }
    ],
    qa: [
      {
        id: 11,
        name: "Priya Sharma",
        role: "QA Lead",
        image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        bio: "Ensures software quality and reliability through comprehensive testing.",
        social: {
          linkedin: "https://linkedin.com",
          email: "priya@example.com"
        },
        expertise: ["Automated Testing", "Performance Testing", "Security Testing"],
        color: "from-emerald-500 to-green-600"
      }
    ]
  };

  const filters = [
    { id: "all", label: "All Team", count: 11 },
    { id: "leadership", label: "Leadership", count: 3 },
    { id: "developers", label: "Developers", count: 5 },
    { id: "design", label: "Design", count: 2 },
    { id: "qa", label: "Quality Assurance", count: 1 }
  ];

  const filteredMembers = activeFilter === "all" 
    ? [...teamMembers.leadership, ...teamMembers.developers, ...teamMembers.design, ...teamMembers.qa]
    : teamMembers[activeFilter];

  return (
    <div className="min-h-screen bg-gray-900 pt-20 pb-32">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent"></div>
        <div className="absolute inset-0 opacity-5">
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(90deg, #06b6d4 1px, transparent 1px),
                               linear-gradient(180deg, #06b6d4 1px, transparent 1px)`,
              backgroundSize: '50px 50px',
            }}
          ></div>
        </div>
      </div>

      {/* Gradient Orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-purple-500/10 to-pink-600/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <div className="inline-flex items-center space-x-2 mb-4">
            <div className="w-3 h-0.5 bg-cyan-400"></div>
            <span className="text-cyan-400 font-semibold tracking-wider text-sm uppercase">
              Meet Our Team
            </span>
            <div className="w-3 h-0.5 bg-cyan-400"></div>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            The Minds Behind
            <span className="text-cyan-400 block mt-2">The Innovation</span>
          </h1>
          
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Our diverse team of experts combines technical excellence with creative thinking 
            to deliver exceptional digital solutions that transform businesses.
          </p>
          
        </div>

        {/* Team Philosophy */}
        <div className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 mb-16 max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="lg:w-1/3">
              <div className="text-8xl text-cyan-400/20 mb-4">
                <FaQuoteLeft />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Philosophy</h3>
              <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full mb-6"></div>
            </div>
            <div className="lg:w-2/3">
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                We believe that great technology is built by great teams. Our culture fosters 
                collaboration, continuous learning, and innovation. Each team member brings 
                unique perspectives that contribute to creating solutions that exceed expectations.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  "Collaborative Innovation",
                  "Continuous Learning",
                  "User-Centric Approach",
                  "Technical Excellence"
                ].map((value, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                    <span className="text-gray-300">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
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

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-16">
          {filteredMembers.map((member) => (
            <div
              key={member.id}
              className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/30 rounded-2xl overflow-hidden hover:border-cyan-500/30 transition-all duration-300 group"
              onMouseEnter={() => setHoveredMember(member.id)}
              onMouseLeave={() => setHoveredMember(null)}
            >
              {/* Profile Image with Gradient Overlay */}
              <div className="relative h-64 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${member.color} opacity-20`}></div>
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Social Links Overlay */}
                <div className={`absolute bottom-4 right-4 flex space-x-2 transition-all duration-300 ${
                  hoveredMember === member.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}>
                  {member.social.linkedin && (
                    <a
                      href={member.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-gray-900/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-300 hover:text-white hover:bg-cyan-600 transition-all"
                      aria-label="LinkedIn"
                    >
                      <FaLinkedin className="w-4 h-4" />
                    </a>
                  )}
                  {member.social.twitter && (
                    <a
                      href={member.social.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-gray-900/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-300 hover:text-white hover:bg-blue-600 transition-all"
                      aria-label="Twitter"
                    >
                      <FaTwitter className="w-4 h-4" />
                    </a>
                  )}
                  {member.social.github && (
                    <a
                      href={member.social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-gray-900/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-300 hover:text-white hover:bg-gray-800 transition-all"
                      aria-label="GitHub"
                    >
                      <FaGithub className="w-4 h-4" />
                    </a>
                  )}
                  {member.social.email && (
                    <a
                      href={`mailto:${member.social.email}`}
                      className="w-10 h-10 bg-gray-900/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-300 hover:text-white hover:bg-red-600 transition-all"
                      aria-label="Email"
                    >
                      <FaEnvelope className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

              {/* Profile Content */}
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-cyan-400 font-medium text-sm mb-3">{member.role}</p>
                  <p className="text-gray-400 text-sm leading-relaxed">{member.bio}</p>
                </div>

                {/* Expertise Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {member.expertise.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-900/50 backdrop-blur-sm text-gray-300 text-xs font-medium rounded-full border border-gray-700/50"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Contact CTA */}
                <button className="w-full py-3 bg-linear-to-r from-gray-800/50 to-gray-900/50 border border-gray-700/50 text-gray-300 rounded-lg hover:border-cyan-500/50 hover:text-white transition-all flex items-center justify-center group/contact">
                  <span>Contact {member.name.split(' ')[0]}</span>
                  <MdKeyboardArrowRight className="w-5 h-5 ml-2 transform group-hover/contact:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-linear-to-r from-gray-800/30 to-gray-900/30 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 md:p-12 text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Join Our Growing Team
            </h3>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              We're always looking for talented individuals who are passionate about technology 
              and innovation. Explore career opportunities and become part of our journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-linear-to-r from-cyan-600 to-blue-600 text-white font-semibold rounded-lg hover:from-cyan-700 hover:to-blue-700 transition-all shadow-lg shadow-cyan-500/20 flex items-center justify-center group">
                <span>View Open Positions</span>
                <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                </svg>
              </button>
              <button className="px-8 py-4 bg-gray-800/70 backdrop-blur-sm border border-gray-700 text-white font-semibold rounded-lg hover:bg-gray-800 transition-all flex items-center justify-center group">
                <FaEnvelope className="w-5 h-5 mr-2" />
                <span>Contact HR</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamPage;