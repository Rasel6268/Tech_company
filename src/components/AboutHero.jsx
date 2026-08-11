"use client";
import React from "react";

const AboutHero = () => {
  return (
    <section className="relative min-h-[60vh] py-28 flex items-center overflow-hidden bg-gray-950">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25"
        style={{
          backgroundImage: "url(https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80)",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-950/80 to-gray-950"></div>
      </div>

      <div className="relative z-10 w-11/12 max-w-7xl mx-auto px-4 text-center sm:text-left">
        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-4">
            <span className="text-cyan-400 font-semibold tracking-wider text-xs uppercase">
              About QuisitiveTech
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
            Engineering the Future of <span className="text-gradient">Digital Intelligence</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 leading-relaxed">
            We are a team of senior engineers, cloud architects, and UX strategists dedicated to turning complex business ideas into high-impact software products.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;