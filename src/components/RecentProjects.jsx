"use client";
import React, { useState, useRef } from "react";
import { FaPlay, FaExternalLinkAlt, FaGithub, FaYoutube } from "react-icons/fa";
import { MdChevronLeft, MdChevronRight, MdClose, MdCheckCircle } from "react-icons/md";

const RecentProjects = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProjectModal, setSelectedProjectModal] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);
  const containerRef = useRef(null);

  const categories = ["All", "Web Application", "Mobile Application", "Enterprise Software", "AI/ML Solutions"];

  const projects = [
    {
      id: 1,
      title: "FinTech Intelligent Trading Portal",
      description: "Real-time algorithmic trading dashboard with biometric auth and live market telemetry.",
      category: "Web Application",
      techStack: ["Next.js", "Node.js", "Python AI", "WebSockets"],
      videoId: "LXb3EKWsInQ",
      thumbnail: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      liveUrl: "https://quisitivetech.com",
      githubUrl: "https://github.com",
      duration: "1:45",
      client: "CapitalPulse Financial",
      metrics: "+310% Trading Speed",
      features: [
        "Biometric Passkey Authentication",
        "Sub-millisecond WebSocket Stream",
        "AI Portfolio Risk Assessor",
        "Automated Compliance Export"
      ]
    },
    {
      id: 2,
      title: "Telehealth AI Diagnostic Platform",
      description: "HIPAA-compliant telemedicine suite featuring real-time AI triage assistant and patient portal.",
      category: "AI/ML Solutions",
      techStack: ["React", "Python", "TensorFlow", "AWS Cloud"],
      videoId: "9bZkp7q19f0",
      thumbnail: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      liveUrl: "https://quisitivetech.com",
      githubUrl: "https://github.com",
      duration: "2:15",
      client: "MediCare Global",
      metrics: "65% Cost Reduction",
      features: [
        "Interactive Video Telemedicine",
        "AI Patient Symptom Triage",
        "EHR Integration (HL7 / FHIR)",
        "HIPAA & GDPR Compliant"
      ]
    },
    {
      id: 3,
      title: "Omnichannel E-Commerce AI Engine",
      description: "High-volume retail engine processing 50k+ daily transactions with personalized recommendation AI.",
      category: "Web Application",
      techStack: ["Next.js 19", "GraphQL", "Stripe", "Redis"],
      videoId: "0J2QdDbelmY",
      thumbnail: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      liveUrl: "https://quisitivetech.com",
      githubUrl: "https://github.com",
      duration: "1:30",
      client: "Aura Luxury Retail",
      metrics: "240% Sales Growth",
      features: [
        "Dynamic AI Recommendations",
        "Sub-second Checkout Funnel",
        "Multi-Currency & Tax Engine",
        "Headless Contentful CMS"
      ]
    },
    {
      id: 4,
      title: "Cross-Platform Logistics Companion",
      description: "Real-time fleet tracking app with predictive GPS route optimization and offline sync.",
      category: "Mobile Application",
      techStack: ["React Native", "Firebase", "Google Maps", "Docker"],
      videoId: "C0DPdy98e4c",
      thumbnail: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      liveUrl: "https://quisitivetech.com",
      githubUrl: "https://github.com",
      duration: "2:00",
      client: "SwiftTrack Logistics",
      metrics: "40% Fuel Cost Saved",
      features: [
        "Real-time Telematics Tracking",
        "Driver Delivery Proof Capture",
        "Offline Database Sync",
        "Push Alerts & Incident Logs"
      ]
    },
    {
      id: 5,
      title: "Enterprise Cloud Microservices Core",
      description: "Cloud migration and containerized architecture supporting 10M+ daily active requests.",
      category: "Enterprise Software",
      techStack: ["Kubernetes", "Go", "PostgreSQL", "Azure"],
      videoId: "0J2QdDbelmY",
      thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      liveUrl: "https://quisitivetech.com",
      githubUrl: "https://github.com",
      duration: "2:30",
      client: "Nexus Enterprise SaaS",
      metrics: "99.99% Availability",
      features: [
        "Zero-Downtime Migration",
        "Automated Failover System",
        "SOC2 Compliance Audited",
        "Prometheus & Grafana Alerting"
      ]
    }
  ];

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter(p => p.category === activeCategory);

  const scrollLeft = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: -380, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: 380, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative bg-gray-950 py-20 lg:py-28 overflow-hidden border-t border-gray-900">
      {/* Video Modal */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="relative w-full max-w-4xl bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 shadow-2xl">
            <div className="flex justify-between items-center px-6 py-4 border-b border-gray-800">
              <span className="text-white font-bold text-sm">QuisitiveTech Project Demo</span>
              <button
                onClick={() => setActiveVideo(null)}
                className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
              >
                <MdClose className="w-6 h-6" />
              </button>
            </div>
            <div className="relative pt-[56.25%]">
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1&rel=0`}
                title="Project Video Demo"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}

      {/* Detail Showcase Modal */}
      {selectedProjectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-3xl bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="relative h-64 sm:h-80 overflow-hidden">
              <img
                src={selectedProjectModal.thumbnail}
                alt={selectedProjectModal.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent"></div>
              <button
                onClick={() => setSelectedProjectModal(null)}
                className="absolute top-4 right-4 w-9 h-9 bg-gray-950/80 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:text-cyan-400 border border-gray-800 transition-colors"
              >
                <MdClose className="w-5 h-5" />
              </button>
              <div className="absolute bottom-6 left-6 right-6">
                <span className="px-3 py-1 bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 text-xs font-semibold rounded-full mb-2 inline-block">
                  {selectedProjectModal.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">{selectedProjectModal.title}</h3>
                <p className="text-gray-300 text-xs sm:text-sm mt-1">{selectedProjectModal.client}</p>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h4 className="text-white font-bold text-base mb-2">Project Overview</h4>
                <p className="text-gray-300 text-sm leading-relaxed">{selectedProjectModal.description}</p>
              </div>

              <div className="bg-gray-950/80 border border-gray-800 rounded-xl p-4 flex items-center justify-between">
                <span className="text-xs text-gray-400 font-medium">Quantified Client Impact:</span>
                <span className="text-sm font-extrabold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-lg border border-emerald-500/30">
                  {selectedProjectModal.metrics}
                </span>
              </div>

              <div>
                <h4 className="text-white font-bold text-base mb-3">Key Architectural Features</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedProjectModal.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-xs text-gray-300 bg-gray-950/60 p-2.5 rounded-lg border border-gray-800/80">
                      <MdCheckCircle className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-white font-bold text-base mb-3">Tech Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProjectModal.techStack.map((tech, idx) => (
                    <span key={idx} className="px-3 py-1 bg-gray-950 border border-gray-800 text-cyan-400 text-xs font-semibold rounded-lg">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-800 flex items-center justify-between gap-4">
                <button
                  onClick={() => {
                    setActiveVideo(selectedProjectModal.videoId);
                    setSelectedProjectModal(null);
                  }}
                  className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-xs rounded-xl shadow-lg shadow-cyan-500/20 flex items-center space-x-2"
                >
                  <FaYoutube className="w-4 h-4" />
                  <span>Watch Video Walkthrough</span>
                </button>

                <a
                  href={selectedProjectModal.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 bg-gray-800 hover:bg-gray-700 text-white font-semibold text-xs rounded-xl transition-colors flex items-center space-x-2 border border-gray-700"
                >
                  <span>Live Demo</span>
                  <FaExternalLinkAlt className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Content Container */}
      <div className="relative z-10 w-11/12 max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-4">
            <span className="text-cyan-400 font-semibold tracking-wider text-xs uppercase">
              Featured Portfolio — QuisitiveTech
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            Engineering Impact Across <span className="text-gradient">Industries</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base">
            Explore recent digital products designed, built, and deployed by our team.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 border ${
                activeCategory === category
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white border-transparent shadow-lg shadow-cyan-500/20"
                  : "bg-gray-900 text-gray-400 border-gray-800 hover:text-white hover:border-gray-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Carousel Controls */}
        <div className="relative">
          <button
            onClick={scrollLeft}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 sm:-translate-x-6 z-20 w-11 h-11 bg-gray-900/90 border border-gray-800 rounded-full flex items-center justify-center text-gray-300 hover:text-white hover:border-cyan-500/50 transition-all shadow-xl"
            aria-label="Scroll left"
          >
            <MdChevronLeft className="w-6 h-6" />
          </button>
          
          <button
            onClick={scrollRight}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 sm:translate-x-6 z-20 w-11 h-11 bg-gray-900/90 border border-gray-800 rounded-full flex items-center justify-center text-gray-300 hover:text-white hover:border-cyan-500/50 transition-all shadow-xl"
            aria-label="Scroll right"
          >
            <MdChevronRight className="w-6 h-6" />
          </button>

          {/* Cards Track */}
          <div
            ref={containerRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide pb-6 pt-2 snap-x snap-mandatory scroll-smooth"
          >
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="shrink-0 w-full sm:w-[340px] md:w-[380px] snap-start"
              >
                <div className="bg-gray-900/70 backdrop-blur-md border border-gray-800 rounded-2xl overflow-hidden hover:border-cyan-500/40 transition-all duration-300 group h-full flex flex-col justify-between shadow-xl">
                  {/* Thumbnail & Video Play */}
                  <div className="relative h-48 sm:h-52 overflow-hidden bg-gray-950">
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent"></div>
                    
                    <span className="absolute top-4 left-4 px-3 py-1 bg-gray-950/80 backdrop-blur-md border border-gray-800 text-cyan-400 text-xs font-semibold rounded-full">
                      {project.category}
                    </span>

                    <button
                      onClick={() => setActiveVideo(project.videoId)}
                      className="absolute inset-0 flex items-center justify-center group/play"
                    >
                      <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-white shadow-xl group-hover/play:scale-110 transition-transform">
                        <FaPlay className="w-5 h-5 ml-1" />
                      </div>
                    </button>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors line-clamp-1">
                        {project.title}
                      </h3>
                      <p className="text-gray-400 text-xs leading-relaxed line-clamp-2 mb-3">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {project.techStack.map((tech, idx) => (
                          <span key={idx} className="px-2.5 py-0.5 bg-gray-950 border border-gray-800 text-cyan-400 text-[11px] font-mono rounded-md">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-800/80 flex items-center justify-between">
                      <button
                        onClick={() => setSelectedProjectModal(project)}
                        className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                      >
                        View Project Details →
                      </button>

                      <span className="text-[11px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md">
                        {project.metrics}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RecentProjects;