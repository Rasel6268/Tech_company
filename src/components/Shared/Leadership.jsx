"use client";
import React from "react";
import { FaLinkedin, FaTwitter } from "react-icons/fa";

const Leadership = () => {
  const leaders = [
    {
      name: "Alex Morgan",
      position: "Chief Executive Officer",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      bio: "20+ years driving digital transformation, cloud architecture, and enterprise software growth.",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
    },
    {
      name: "Sarah Chen",
      position: "Chief Technology Officer",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      bio: "Former Distributed Systems Lead at Google. Specialist in AI agents and distributed databases.",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
    },
    {
      name: "Michael Rodriguez",
      position: "VP of Engineering",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      bio: "DevOps expert overseeing security compliance, CI/CD pipelines, and high-throughput backend APIs.",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
    },
    {
      name: "Priya Sharma",
      position: "Head of Product & Design",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      bio: "UX strategist with 12+ years creating award-winning design systems and user-centered web apps.",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
    },
  ];

  return (
    <section className="py-20 bg-gray-950 border-t border-gray-900">
      <div className="w-11/12 max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-4">
            <span className="text-cyan-400 font-semibold tracking-wider text-xs uppercase">
              Leadership Team
            </span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Meet the Visionaries Behind <span className="text-gradient">QuisitiveTech</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base">
            Engineers, designers, and strategists committed to engineering world-class digital products.
          </p>
        </div>

        {/* Leaders Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {leaders.map((leader, index) => (
            <div
              key={index}
              className="bg-gray-900/60 border border-gray-800 rounded-2xl overflow-hidden hover:border-cyan-500/40 transition-all duration-300 group hover:-translate-y-1 shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="h-64 overflow-hidden relative bg-gray-950">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-1">{leader.name}</h3>
                  <p className="text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-3">{leader.position}</p>
                  <p className="text-gray-400 text-xs leading-relaxed mb-4">{leader.bio}</p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-0 flex space-x-3">
                <a
                  href={leader.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-gray-950 border border-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-all"
                  aria-label={`${leader.name} LinkedIn`}
                >
                  <FaLinkedin className="w-4 h-4" />
                </a>
                <a
                  href={leader.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-gray-950 border border-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-all"
                  aria-label={`${leader.name} Twitter`}
                >
                  <FaTwitter className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Leadership;