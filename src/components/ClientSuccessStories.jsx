"use client";
import React, { useRef, useEffect, useState } from "react";
import { FaPlay, FaQuoteLeft, FaStar } from "react-icons/fa";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";

const ClientSuccessStories = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [activeVideo, setActiveVideo] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const clientStories = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "CEO, TechStart Inc.",
      companyLogo: "TS",
      videoId: "0J2QdDbelmY", // YouTube video ID
      quote: "Their team transformed our e-commerce platform completely. Sales increased by 240% within 3 months.",
      duration: "2:45",
      rating: 5,
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "CTO, HealthTech Pro",
      companyLogo: "HT",
      videoId: "9bZkp7q19f0", // YouTube video ID
      quote: "The AI integration they built for our platform reduced operational costs by 65%.",
      duration: "3:20",
      rating: 5,
    },
    {
      id: 3,
      name: "Emma Rodriguez",
      role: "Product Director, FinFlow",
      companyLogo: "FF",
      videoId: "LXb3EKWsInQ", // YouTube video ID
      quote: "Their mobile app development exceeded all expectations. User retention is at an all-time high.",
      duration: "4:15",
      rating: 5,
    },
    {
      id: 4,
      name: "David Park",
      role: "Operations Manager, CloudScale",
      companyLogo: "CS",
      videoId: "C0DPdy98e4c", // YouTube video ID
      quote: "Their cloud migration solution saved us $500k annually and improved system reliability.",
      duration: "3:45",
      rating: 5,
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

  if (!isMounted) {
    return null;
  }

  return (
    <section className="relative bg-gray-900 py-20 lg:py-28 overflow-hidden">
      {/* Video Modal */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
          <div className="relative w-full max-w-4xl">
            <button
              onClick={handleCloseVideo}
              className="absolute -top-12 right-0 text-white hover:text-cyan-400 transition-colors"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
            <div className="relative pt-[56.25%]">
              <iframe
                className="absolute inset-0 w-full h-full rounded-lg"
                src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1&rel=0`}
                title="YouTube video player"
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
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-gradient-to-br from-purple-500/10 to-pink-600/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 mb-4">
            <div className="w-3 h-0.5 bg-cyan-400"></div>
            <span className="text-cyan-400 font-semibold tracking-wider text-sm uppercase">
              Client Success Stories
            </span>
            <div className="w-3 h-0.5 bg-cyan-400"></div>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Real Results,
            <span className="text-cyan-400 block mt-2">Real Impact</span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Different businesses have different types of operational requirements. 
            Here's how we've helped companies like yours achieve remarkable success.
          </p>
        </div>

        {/* Custom Carousel Container */}
        <div className="relative">
          {/* Custom Navigation Buttons */}
          <button
            onClick={scrollLeft}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 lg:-translate-x-12 z-20 w-12 h-12 bg-gray-800/80 backdrop-blur-sm border border-gray-700/50 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:border-cyan-500/50 hover:bg-gray-800 transition-all group"
            aria-label="Previous testimonial"
          >
            <MdChevronLeft className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </button>
          
          <button
            onClick={scrollRight}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 lg:translate-x-12 z-20 w-12 h-12 bg-gray-800/80 backdrop-blur-sm border border-gray-700/50 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:border-cyan-500/50 hover:bg-gray-800 transition-all group"
            aria-label="Next testimonial"
          >
            <MdChevronRight className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </button>

          {/* Custom Carousel */}
          <div 
            ref={containerRef}
            className="flex gap-6 lg:gap-8 overflow-x-auto scrollbar-hide pb-8 snap-x snap-mandatory scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {clientStories.map((story) => (
              <div 
                key={story.id}
                className="shrink-0 w-full sm:w-4/5 md:w-[45%] lg:w-[35%] xl:w-[30%] snap-start"
              >
                <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl overflow-hidden hover:border-cyan-500/30 transition-all duration-300 group h-full">
                  <div className="relative h-48 md:h-56 lg:h-64 overflow-hidden">
                    {/* YouTube Video Thumbnail */}
                    <div className="absolute inset-0">
                      <img
                        src={`https://img.youtube.com/vi/${story.videoId}/maxresdefault.jpg`}
                        alt={story.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        onError={(e) => {
                          e.target.src = `https://img.youtube.com/vi/${story.videoId}/hqdefault.jpg`;
                        }}
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-gray-900 via-gray-900/70 to-transparent"></div>
                      
                      {/* Play Button Overlay */}
                      <button
                        onClick={() => handlePlayVideo(story.videoId)}
                        className="absolute inset-0 flex items-center justify-center group/play"
                      >
                        <div className="w-16 h-16 bg-linear-to-br from-cyan-500/90 to-blue-600/90 rounded-full flex items-center justify-center transform group-hover/play:scale-110 transition-all duration-300 shadow-2xl">
                          <FaPlay className="w-6 h-6 text-white ml-1" />
                        </div>
                      </button>
                      
                      {/* Video Duration */}
                      <div className="absolute bottom-4 right-4 px-3 py-1 bg-gray-900/80 backdrop-blur-sm rounded-full text-sm text-white">
                        {story.duration}
                      </div>
                      
                      {/* Company Logo */}
                      <div className="absolute top-4 left-4 w-12 h-12 bg-linear-to-br from-cyan-600 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                        {story.companyLogo}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 md:p-8">
                    {/* Quote */}
                    <div className="mb-6">
                      <FaQuoteLeft className="w-8 h-8 text-cyan-400/50 mb-4" />
                      <p className="text-lg text-gray-300 italic mb-6 leading-relaxed">
                        "{story.quote}"
                      </p>
                    </div>

                    {/* Client Info */}
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-white font-semibold text-lg">{story.name}</h4>
                        <p className="text-gray-400 text-sm">{story.role}</p>
                      </div>
                      
                      {/* Rating */}
                      <div className="flex items-center space-x-1">
                        {[...Array(story.rating)].map((_, i) => (
                          <FaStar key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <button className="px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold rounded-lg hover:from-cyan-700 hover:to-blue-700 transition-all shadow-lg shadow-cyan-500/20 flex items-center justify-center mx-auto group">
            <span>View All Case Studies</span>
            <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
            </svg>
          </button>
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

export default ClientSuccessStories;