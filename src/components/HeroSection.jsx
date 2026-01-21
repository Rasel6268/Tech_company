"use client";
import React, { useState, useEffect } from "react";

const HeroSection = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [scrolled]);

  const navItems = [
    { name: "HOME", href: "/home" },
    { name: "ABOUT US", href: "/about" },
    { name: "SERVICES", href: "/services" },
    { name: "TECHNOLOGIES", href: "/technologies" },
    { name: "PORTFOLIO", href: "/portfolio" },
    { name: "CASE STUDIES", href: "/case_study" },
    { name: "BLOGS", href: "/blogs" },
  ];

  const techIcons = [
    { name: "React", icon: "⚛️", color: "text-cyan-400" },
    { name: "Node", icon: "⬢", color: "text-green-500" },
    { name: "Python", icon: "🐍", color: "text-yellow-400" },
    { name: "AWS", icon: "☁️", color: "text-orange-500" },
    { name: "AI", icon: "🤖", color: "text-purple-400" },
  ];

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Hero Background */}
      <div
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80)",
        }}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
      >
        <div className="absolute inset-0 bg-linear-to-b from-gray-900/95 via-gray-900/80 to-gray-900/95"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(90deg, #06b6d4 1px, transparent 1px),
                             linear-gradient(180deg, #06b6d4 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}></div>
        </div>
      </div>

      {/* Navbar with w-11/12 container */}
     

      {/* Hero Content with w-11/12 container */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="w-10/12 mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Main Content */}
            <div className="text-left">
              {/* Main Tagline */}
              <div className="mb-8">
                <div className="inline-flex items-center space-x-2 mb-4">
                  <div className="w-3 h-0.5 bg-cyan-400"></div>
                  <span className="text-cyan-400 font-semibold tracking-wider text-sm uppercase">
                    Software Development Agency
                  </span>
                  <div className="w-3 h-0.5 bg-cyan-400"></div>
                </div>
                
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                  We Transform
                  <span className="block mt-2">
                    <span className="relative">
                      <span className="text-cyan-400">Ideas</span>
                      <span className="absolute -bottom-1 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-cyan-300 rounded-full"></span>
                    </span>
                    <span className="mx-2 text-gray-300">Into</span>
                    <span className="relative">
                      <span className="text-cyan-400">Technology</span>
                      <span className="absolute -bottom-1 left-0 w-full h-1 bg-gradient-to-r from-cyan-300 to-cyan-500 rounded-full"></span>
                    </span>
                  </span>
                </h1>

                {/* Subheading */}
                <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
                  Building innovative digital solutions that drive growth and transform businesses
                </p>
              </div>
              
              {/* Supporting Description */}
              <p className="text-lg text-gray-400 mb-10 leading-relaxed">
                We specialize in creating cutting-edge software solutions, scalable applications, 
                and intelligent systems that turn your vision into powerful digital products.
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-16">
                <button className="px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold rounded-lg hover:from-cyan-700 hover:to-blue-700 transition-all shadow-lg shadow-cyan-500/20 flex items-center justify-center group">
                  <span>Start Your Project</span>
                  <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                  </svg>
                </button>
                <button className="px-8 py-4 bg-gray-800/70 backdrop-blur-sm border border-gray-700 text-white font-semibold rounded-lg hover:bg-gray-800 transition-all flex items-center justify-center group">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  <span>View Case Studies</span>
                </button>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-700/50">
                {[
                  { number: "300+", label: "Projects", icon: "🚀" },
                  { number: "98%", label: "Satisfaction", icon: "⭐" },
                  { number: "75+", label: "Experts", icon: "👨‍💻" },
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl md:text-3xl font-bold text-white mb-2">{stat.number}</div>
                    <div className="text-gray-400 text-sm flex items-center justify-center">
                      <span className="mr-2">{stat.icon}</span>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column - Visual Elements */}
            <div className="hidden lg:block relative">
              {/* Floating Tech Icons */}
              <div className="absolute -top-8 -right-8 w-64 h-64 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 rounded-full blur-xl"></div>
              <div className="absolute -bottom-8 -left-8 w-56 h-56 bg-gradient-to-br from-purple-500/10 to-pink-600/10 rounded-full blur-xl"></div>
              
              {/* Code Transformation Visualization */}
              <div className="bg-gray-900/80 backdrop-blur-sm border border-gray-700 rounded-xl p-6 shadow-2xl transform hover:scale-[1.02] transition-transform duration-300">
                <div className="flex justify-between items-center mb-6">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <div className="text-cyan-400 text-sm font-medium">transformation.js</div>
                </div>
                
                {/* Code Visualization */}
                <div className="space-y-4">
                  {/* Idea Section */}
                  <div className="bg-gray-800/50 rounded-lg p-4 border-l-4 border-yellow-500/50">
                    <div className="text-yellow-400 text-sm font-medium mb-2">// Your Vision</div>
                    <div className="text-gray-300 text-sm">
                      <span className="text-cyan-400">const</span> idea = {"{"}
                      <div className="ml-4">
                        <span className="text-green-400">goal</span>: <span className="text-purple-400">"Business Growth"</span>,<br />
                        <span className="text-green-400">vision</span>: <span className="text-purple-400">"Innovative Solution"</span>,<br />
                        <span className="text-green-400">impact</span>: <span className="text-purple-400">"Market Leadership"</span>
                      </div>
                      {"}"};
                    </div>
                  </div>

                  {/* Transformation Arrow */}
                  <div className="flex justify-center">
                    <div className="text-cyan-400 animate-pulse">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
                      </svg>
                    </div>
                  </div>

                  {/* Technology Section */}
                  <div className="bg-gray-800/50 rounded-lg p-4 border-l-4 border-green-500/50">
                    <div className="text-green-400 text-sm font-medium mb-2">// Our Technology</div>
                    <div className="text-gray-300 text-sm">
                      <span className="text-cyan-400">const</span> technology = {"{"}
                      <div className="ml-4">
                        <span className="text-green-400">platform</span>: <span className="text-purple-400">"Scalable Web App"</span>,<br />
                        <span className="text-green-400">stack</span>: [<span className="text-purple-400">"React"</span>, <span className="text-purple-400">"Node.js"</span>, <span className="text-purple-400">"AWS"</span>],<br />
                        <span className="text-green-400">features</span>: <span className="text-purple-400">"AI Integration"</span>
                      </div>
                      {"}"};
                    </div>
                  </div>

                  {/* Result */}
                  <div className="mt-6 text-center">
                    <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-cyan-600/20 to-blue-600/20 px-4 py-2 rounded-lg">
                      <span className="text-green-400">✓</span>
                      <span className="text-white font-medium text-sm">Digital Product Ready!</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tech Stack Badges */}
              <div className="flex flex-wrap gap-3 mt-8 justify-center">
                {techIcons.map((tech, index) => (
                  <div 
                    key={tech.name} 
                    className={`px-4 py-2 bg-gray-800/70 backdrop-blur-sm rounded-lg flex items-center space-x-2 border border-gray-700/50 hover:border-cyan-500/30 transition-colors ${tech.color}`}
                  >
                    <span>{tech.icon}</span>
                    <span className="text-sm font-medium">{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex flex-col items-center">
          <span className="text-gray-400 text-sm mb-2 animate-pulse">Discover more</span>
          <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-cyan-500 rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;