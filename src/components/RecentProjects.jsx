"use client";
import React, { useState, useRef } from "react";
import { FaPlay, FaExternalLinkAlt, FaGithub, FaYoutube } from "react-icons/fa";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";

const RecentProjects = () => {
  const [activeVideo, setActiveVideo] = useState(null);
  const containerRef = useRef(null);

  const recentProjects = [
    {
      id: 1,
      title: "E-Commerce AI Platform",
      description: "Intelligent shopping platform with AI-powered recommendations and real-time analytics",
      category: "Web Application",
      techStack: ["Next.js", "Node.js", "MongoDB", "TensorFlow"],
      videoId: "0J2QdDbelmY",
      thumbnail: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
      duration: "1:30",
      features: [
        "AI Product Recommendations",
        "Real-time Analytics Dashboard",
        "Secure Payment Integration",
        "Mobile-First Design"
      ]
    },
    {
      id: 2,
      title: "Healthcare Management System",
      description: "Comprehensive patient management and telemedicine platform for healthcare providers",
      category: "Enterprise Software",
      techStack: ["React", "Python", "PostgreSQL", "AWS"],
      videoId: "9bZkp7q19f0",
      thumbnail: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
      duration: "2:15",
      features: [
        "Telemedicine Integration",
        "Patient Records Management",
        "Appointment Scheduling",
        "HIPAA Compliant"
      ]
    },
    {
      id: 3,
      title: "FinTech Mobile App",
      description: "Secure mobile banking application with biometric authentication and investment features",
      category: "Mobile Application",
      techStack: ["React Native", "Firebase", "Stripe", "Redis"],
      videoId: "LXb3EKWsInQ",
      thumbnail: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
      duration: "1:45",
      features: [
        "Biometric Authentication",
        "Real-time Transactions",
        "Investment Portfolio",
        "Budget Tracking"
      ]
    },
    {
      id: 4,
      title: "EdTech Learning Platform",
      description: "Interactive online learning platform with AI tutors and personalized learning paths",
      category: "Web Application",
      techStack: ["Vue.js", "Django", "Docker", "Google Cloud"],
      videoId: "C0DPdy98e4c",
      thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
      duration: "2:30",
      features: [
        "AI-Powered Tutoring",
        "Interactive Content",
        "Progress Analytics",
        "Multi-language Support"
      ]
    },
    {
      id: 5,
      title: "Logistics Tracking System",
      description: "Real-time shipment tracking and fleet management system with predictive analytics",
      category: "Enterprise Software",
      techStack: ["Angular", "Java", "Kubernetes", "Azure"],
      videoId: "dQw4w9WgXcQ",
      thumbnail: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
      duration: "2:00",
      features: [
        "Real-time GPS Tracking",
        "Predictive Delivery Times",
        "Automated Route Optimization",
        "Inventory Management"
      ]
    },
    {
      id: 6,
      title: "Social Media Analytics",
      description: "Comprehensive social media monitoring and analytics dashboard for brands",
      category: "SaaS Platform",
      techStack: ["Svelte", "Express.js", "GraphQL", "MongoDB"],
      videoId: "T5Q5Q5Q5Q5Q",
      thumbnail: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
      duration: "1:55",
      features: [
        "Social Media Monitoring",
        "Sentiment Analysis",
        "Competitor Analysis",
        "Custom Reporting"
      ]
    }
  ];

  // Manual carousel navigation
  const scrollLeft = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: -400, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: 400, behavior: 'smooth' });
    }
  };

  const handlePlayVideo = (videoId) => {
    setActiveVideo(videoId);
  };

  const handleCloseVideo = () => {
    setActiveVideo(null);
  };

  return (
    <section className="relative bg-gray-900 py-20 lg:py-28 overflow-hidden">
      {/* Video Modal */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
          <div className="relative w-full max-w-4xl">
            <button
              onClick={handleCloseVideo}
              className="absolute -top-12 right-0 text-white hover:text-cyan-400 transition-colors z-50"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
            <div className="relative pt-[56.25%]">
              <iframe
                className="absolute inset-0 w-full h-full rounded-lg"
                src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1&rel=0&modestbranding=1`}
                title="Project Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}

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
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-linear-to-br from-cyan-500/10 to-blue-600/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-linear-to-br from-purple-500/10 to-pink-600/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 mb-4">
            <div className="w-3 h-0.5 bg-cyan-400"></div>
            <span className="text-cyan-400 font-semibold tracking-wider text-sm uppercase">
              Recent Projects
            </span>
            <div className="w-3 h-0.5 bg-cyan-400"></div>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Showcasing Our
            <span className="text-cyan-400 block mt-2">Latest Innovations</span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Explore our portfolio of cutting-edge digital solutions across various industries. 
            Each project represents our commitment to innovation and excellence.
          </p>
        </div>
        {/* Custom Carousel Container */}
        <div className="relative">
          {/* Custom Navigation Buttons */}
          <button
            onClick={scrollLeft}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 lg:-translate-x-12 z-20 w-12 h-12 bg-gray-800/80 backdrop-blur-sm border border-gray-700/50 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:border-cyan-500/50 hover:bg-gray-800 transition-all group"
            aria-label="Previous project"
          >
            <MdChevronLeft className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </button>
          
          <button
            onClick={scrollRight}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 lg:translate-x-12 z-20 w-12 h-12 bg-gray-800/80 backdrop-blur-sm border border-gray-700/50 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:border-cyan-500/50 hover:bg-gray-800 transition-all group"
            aria-label="Next project"
          >
            <MdChevronRight className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </button>

          {/* Custom Carousel */}
          <div 
            ref={containerRef}
            className="flex gap-6 lg:gap-8 overflow-x-auto scrollbar-hide pb-8 snap-x snap-mandatory scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {recentProjects.map((project) => (
              <div 
                key={project.id}
                className="shrink-0 w-full sm:w-4/5 md:w-[45%] lg:w-[35%] xl:w-[30%] snap-start"
              >
                <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl overflow-hidden hover:border-cyan-500/30 transition-all duration-300 group h-full hover:shadow-xl hover:shadow-cyan-500/10">
                  {/* Project Video Thumbnail */}
                  <div className="relative h-48 md:h-56 lg:h-64 overflow-hidden">
                    <div className="absolute inset-0">
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-gray-900 via-gray-900/70 to-transparent"></div>
                      
                      {/* Category Badge */}
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-gray-900/80 backdrop-blur-sm text-cyan-400 text-xs font-medium rounded-full">
                          {project.category}
                        </span>
                      </div>
                      
                      {/* Play Button Overlay */}
                      <button
                        onClick={() => handlePlayVideo(project.videoId)}
                        className="absolute inset-0 flex items-center justify-center group/play"
                      >
                        <div className="w-16 h-16 bg-linear-to-br from-cyan-500/90 to-blue-600/90 rounded-full flex items-center justify-center transform group-hover/play:scale-110 transition-all duration-300 shadow-2xl">
                          <FaPlay className="w-6 h-6 text-white ml-1" />
                        </div>
                      </button>
                      
                      {/* Video Duration */}
                      <div className="absolute bottom-4 right-4 px-3 py-1 bg-gray-900/80 backdrop-blur-sm rounded-full text-sm text-white">
                        {project.duration}
                      </div>
                    </div>
                  </div>

                  {/* Project Content */}
                  <div className="p-6 md:p-8">
                    {/* Project Title and Description */}
                    <div className="mb-6">
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Tech Stack */}
                    <div className="mb-6">
                      <h4 className="text-gray-300 text-sm font-medium mb-3">Tech Stack</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech, index) => (
                          <span 
                            key={index} 
                            className="px-3 py-1 bg-gray-900/50 backdrop-blur-sm text-cyan-400 text-xs font-medium rounded-full border border-gray-700/50"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Key Features */}
                    <div className="mb-8">
                      <h4 className="text-gray-300 text-sm font-medium mb-3">Key Features</h4>
                      <ul className="space-y-2">
                        {project.features.map((feature, index) => (
                          <li key={index} className="flex items-start">
                            <span className="text-cyan-400 mr-2">✓</span>
                            <span className="text-gray-400 text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center justify-between pt-6 border-t border-gray-700/50">
                      <div className="flex gap-3">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:border-cyan-500/50 hover:bg-gray-800 transition-all group/action"
                          aria-label="View Live Project"
                        >
                          <FaExternalLinkAlt className="w-4 h-4 group-hover/action:scale-110 transition-transform" />
                        </a>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:border-blue-500/50 hover:bg-gray-800 transition-all group/action"
                          aria-label="View GitHub Repository"
                        >
                          <FaGithub className="w-5 h-5 group-hover/action:scale-110 transition-transform" />
                        </a>
                      </div>
                      
                      <button
                        onClick={() => handlePlayVideo(project.videoId)}
                        className="px-4 py-2 bg-linear-to-r from-cyan-600/20 to-blue-600/20 border border-cyan-500/30 text-cyan-400 text-sm font-medium rounded-lg hover:from-cyan-600/30 hover:to-blue-600/30 hover:border-cyan-500/50 hover:text-white transition-all flex items-center group/video"
                      >
                        <FaYoutube className="w-4 h-4 mr-2 group-hover/video:scale-110 transition-transform" />
                        Watch Demo
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-20">
          <div className="bg-linear-to-r from-gray-800/30 to-gray-900/30 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Have a Project in Mind?
            </h3>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Let's collaborate to bring your vision to life with innovative technology solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
                <span>View All Projects</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Add custom CSS for scrollbar hiding */}
      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default RecentProjects;