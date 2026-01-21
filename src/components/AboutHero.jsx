"use client";
import { useState, useEffect } from "react";

const AboutHero = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative h-[70vh] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url(https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80)",
        }}
      >
        <div className="absolute inset-0 bg-linear-to-b from-gray-900/90 via-gray-900/70 to-gray-900/90"></div>
      </div>

      <div className="relative z-10 h-full flex items-center">
        <div className="w-11/12 mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              About <span className="text-cyan-400">DevForge</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              We are a team of passionate technologists dedicated to transforming 
              business ideas into innovative digital solutions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;