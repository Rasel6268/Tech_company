"use client";
import React, { useRef, useState } from "react";
import { FaPlay, FaQuoteLeft, FaStar } from "react-icons/fa";
import { MdChevronLeft, MdChevronRight, MdClose } from "react-icons/md";

const ClientSuccessStories = () => {
  const [activeVideo, setActiveVideo] = useState(null);
  const containerRef = useRef(null);

  const clientStories = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "CEO, TechStart Inc.",
      companyLogo: "TS",
      videoId: "0J2QdDbelmY",
      quote: "QuisitiveTech transformed our e-commerce platform completely. Checkout conversion jumped by 240% within 90 days.",
      duration: "2:45",
      rating: 5,
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "CTO, HealthTech Pro",
      companyLogo: "HT",
      videoId: "9bZkp7q19f0",
      quote: "The custom AI triage integration they built reduced our operational cost by 65% while maintaining HIPAA compliance.",
      duration: "3:20",
      rating: 5,
    },
    {
      id: 3,
      name: "Emma Rodriguez",
      role: "VP Product, FinFlow",
      companyLogo: "FF",
      videoId: "LXb3EKWsInQ",
      quote: "Their cross-platform mobile engineering surpassed all expectations. User retention and app rating reached all-time highs.",
      duration: "4:15",
      rating: 5,
    },
    {
      id: 4,
      name: "David Park",
      role: "Operations VP, CloudScale",
      companyLogo: "CS",
      videoId: "C0DPdy98e4c",
      quote: "QuisitiveTech's cloud architecture migration saved us over $500k in annual hosting costs with zero unexpected downtime.",
      duration: "3:45",
      rating: 5,
    }
  ];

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
              <span className="text-white font-bold text-sm">Client Video Testimonial</span>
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
                title="Client Testimonial Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}

      {/* Content Container */}
      <div className="relative z-10 w-11/12 max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-4">
            <span className="text-cyan-400 font-semibold tracking-wider text-xs uppercase">
              Proven Track Record
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            Client Success <span className="text-gradient">Stories</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            Hear directly from founders and engineering leaders who scaled their products with QuisitiveTech.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          <button
            onClick={scrollLeft}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 sm:-translate-x-6 z-20 w-11 h-11 bg-gray-900/90 border border-gray-800 rounded-full flex items-center justify-center text-gray-300 hover:text-white hover:border-cyan-500/50 transition-all shadow-xl"
            aria-label="Previous testimonial"
          >
            <MdChevronLeft className="w-6 h-6" />
          </button>
          
          <button
            onClick={scrollRight}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 sm:translate-x-6 z-20 w-11 h-11 bg-gray-900/90 border border-gray-800 rounded-full flex items-center justify-center text-gray-300 hover:text-white hover:border-cyan-500/50 transition-all shadow-xl"
            aria-label="Next testimonial"
          >
            <MdChevronRight className="w-6 h-6" />
          </button>

          {/* Cards Track */}
          <div
            ref={containerRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide pb-6 pt-2 snap-x snap-mandatory scroll-smooth"
          >
            {clientStories.map((story) => (
              <div
                key={story.id}
                className="shrink-0 w-full sm:w-[350px] md:w-[400px] snap-start"
              >
                <div className="bg-gray-900/70 backdrop-blur-md border border-gray-800 rounded-2xl overflow-hidden hover:border-cyan-500/40 transition-all duration-300 group h-full flex flex-col justify-between shadow-xl">
                  {/* Video Thumbnail */}
                  <div className="relative h-48 overflow-hidden bg-gray-950">
                    <img
                      src={`https://img.youtube.com/vi/${story.videoId}/hqdefault.jpg`}
                      alt={story.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent"></div>
                    
                    <button
                      onClick={() => setActiveVideo(story.videoId)}
                      className="absolute inset-0 flex items-center justify-center group/play"
                    >
                      <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-white shadow-xl group-hover/play:scale-110 transition-transform">
                        <FaPlay className="w-5 h-5 ml-1" />
                      </div>
                    </button>

                    <div className="absolute top-4 left-4 w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-extrabold text-xs shadow-lg">
                      {story.companyLogo}
                    </div>

                    <div className="absolute bottom-4 right-4 px-2.5 py-1 bg-gray-950/80 backdrop-blur-md text-[11px] font-mono text-gray-300 rounded-md">
                      {story.duration}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                    <div>
                      <FaQuoteLeft className="w-6 h-6 text-cyan-400/40 mb-3" />
                      <p className="text-gray-300 text-sm italic leading-relaxed">
                        "{story.quote}"
                      </p>
                    </div>

                    <div className="pt-4 border-t border-gray-800/80 flex items-center justify-between">
                      <div>
                        <h4 className="text-white font-bold text-sm">{story.name}</h4>
                        <p className="text-gray-400 text-xs">{story.role}</p>
                      </div>

                      <div className="flex space-x-1">
                        {[...Array(story.rating)].map((_, i) => (
                          <FaStar key={i} className="w-3.5 h-3.5 text-amber-400" />
                        ))}
                      </div>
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

export default ClientSuccessStories;