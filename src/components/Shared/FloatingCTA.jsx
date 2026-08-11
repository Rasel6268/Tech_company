"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUp, MessageSquare, Sparkles } from "lucide-react";

const FloatingCTA = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end space-y-3 pointer-events-auto">
      {/* Floating Book Consultation Button */}
      <Link
        href="/contact"
        className="flex items-center space-x-2 px-4 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-xs sm:text-sm rounded-full shadow-2xl shadow-cyan-500/30 hover:shadow-cyan-500/50 hover:scale-105 transition-all border border-cyan-400/30 group"
      >
        <Sparkles className="w-4 h-4 text-white animate-spin" style={{ animationDuration: '6s' }} />
        <span className="hidden sm:inline">Book Free Consultation</span>
        <span className="sm:hidden">Consult</span>
        <MessageSquare className="w-4 h-4 ml-1" />
      </Link>

      {/* Back to Top Scroll Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="w-11 h-11 bg-gray-900/90 border border-gray-800 rounded-full flex items-center justify-center text-cyan-400 hover:text-white hover:border-cyan-500/60 hover:bg-gray-800 transition-all shadow-2xl backdrop-blur-md animate-in fade-in duration-300"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
};

export default FloatingCTA;
