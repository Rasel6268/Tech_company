"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight, Play, Sparkles, CheckCircle2, Code2, Cpu } from "lucide-react";

const HeroSection = () => {
  const techIcons = [
    { name: "React", icon: "⚛️" },
    { name: "Next.js", icon: "▲" },
    { name: "Node.js", icon: "⬢" },
    { name: "Python AI", icon: "🐍" },
    { name: "AWS Cloud", icon: "☁️" },
  ];

  return (
    <section className="relative min-h-screen py-24 lg:py-32 flex items-center overflow-hidden bg-slate-50 dark:bg-gray-950 transition-colors duration-300">
      {/* Background Image & Ambient Lights */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0 opacity-15 dark:opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80)",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-slate-50/90 to-slate-50 dark:from-gray-950 dark:via-gray-950/90 dark:to-gray-950"></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none"></div>

      {/* Dynamic Glowing Ambient Orbs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-500/10 dark:bg-blue-500/15 rounded-full blur-3xl pointer-events-none animate-pulse-glow"></div>
      <div className="absolute bottom-10 right-0 w-[30rem] h-[30rem] bg-indigo-600/10 dark:bg-blue-600/15 rounded-full blur-3xl pointer-events-none animate-pulse-glow"></div>

      {/* Content Container */}
      <div className="relative z-10 w-11/12 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 text-left">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center space-x-2.5 px-4 py-2 bg-white/80 dark:bg-gray-900/80 border border-blue-500/30 rounded-full backdrop-blur-md mb-6 shadow-md dark:shadow-lg shadow-blue-500/5">
              <Sparkles className="w-4 h-4 text-blue-600 dark:text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
              <span className="text-xs sm:text-sm font-semibold tracking-wide text-blue-700 dark:text-cyan-300 uppercase">
                QuisitiveTech Digital Innovation
              </span>
            </div>
            
            {/* Hero Main Heading */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight sm:leading-tight tracking-tight">
              Architecting <br className="hidden sm:inline" />
              <span className="text-gradient">Next-Gen Software</span> <br />
              For Ambitious Brands
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-xl text-slate-600 dark:text-gray-300 mb-8 max-w-2xl leading-relaxed">
              We turn complex business vision into scalable web platforms, high-performance mobile applications, and custom AI systems built for real-world impact.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link
                href="/contact"
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-base rounded-xl transition-all shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5 flex items-center justify-center group"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/case-studies"
                className="px-8 py-4 bg-white/80 dark:bg-gray-900/80 hover:bg-slate-100 dark:hover:bg-gray-800 border border-slate-200 dark:border-gray-800 text-slate-800 dark:text-white font-semibold text-base rounded-xl transition-all backdrop-blur-md flex items-center justify-center group shadow-sm"
              >
                <Play className="w-4 h-4 mr-2 text-blue-600 dark:text-cyan-400 fill-blue-600 dark:fill-cyan-400 group-hover:scale-110 transition-transform" />
                <span>Explore Case Studies</span>
              </Link>
            </div>
            
            {/* Key Metrics Stats Row */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-200 dark:border-gray-800/80 max-w-xl">
              {[
                { number: "300+", label: "Delivered Products", icon: "🚀" },
                { number: "99.4%", label: "Client Satisfaction", icon: "⭐" },
                { number: "75+", label: "Senior Engineers", icon: "👨‍💻" },
              ].map((stat, index) => (
                <div key={index} className="text-left">
                  <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-1 tracking-tight">{stat.number}</div>
                  <div className="text-slate-500 dark:text-gray-400 text-xs sm:text-sm flex items-center">
                    <span className="mr-1.5">{stat.icon}</span>
                    <span>{stat.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Code & Architecture Visualizer */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            {/* Glow backing */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur-lg opacity-25 group-hover:opacity-100 transition duration-1000"></div>

            {/* Code Visualization Window */}
            <div className="relative bg-white/90 dark:bg-gray-900/90 border border-slate-200 dark:border-gray-800 rounded-2xl p-6 shadow-2xl backdrop-blur-xl">
              {/* Window Controls */}
              <div className="flex justify-between items-center mb-5 pb-3 border-b border-slate-200 dark:border-gray-800">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-red-500/80 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500/80 rounded-full"></div>
                  <div className="w-3 h-3 bg-emerald-500/80 rounded-full"></div>
                </div>
                <div className="text-blue-600 dark:text-cyan-400 text-xs font-mono font-medium flex items-center space-x-1.5">
                  <Code2 className="w-3.5 h-3.5" />
                  <span>quisitiveTechEngine.ts</span>
                </div>
              </div>
              
              {/* Code Snippets */}
              <div className="space-y-4 font-mono text-xs sm:text-sm">
                {/* Vision Box */}
                <div className="bg-slate-50 dark:bg-gray-950/80 rounded-xl p-4 border-l-4 border-blue-600 dark:border-cyan-400 shadow-inner">
                  <div className="text-blue-600 dark:text-cyan-400 font-semibold mb-1 text-xs">// 01. Client Requirement</div>
                  <div className="text-slate-800 dark:text-gray-300">
                    <span className="text-purple-600 dark:text-purple-400">const</span> clientGoals = {"{"}
                    <div className="ml-4">
                      <span className="text-blue-700 dark:text-cyan-300">scope</span>: <span className="text-emerald-600 dark:text-emerald-300">"Enterprise Digital Product"</span>,<br />
                      <span className="text-blue-700 dark:text-cyan-300">scalability</span>: <span className="text-emerald-600 dark:text-emerald-300">"Global Multi-Region"</span>,<br />
                      <span className="text-blue-700 dark:text-cyan-300">aiIntegration</span>: <span className="text-amber-600 dark:text-amber-300">true</span>
                    </div>
                    {"}"};
                  </div>
                </div>

                {/* Processing Indicator */}
                <div className="flex items-center justify-center space-x-2 text-blue-600 dark:text-cyan-400 py-1">
                  <Cpu className="w-4 h-4 animate-spin" style={{ animationDuration: '4s' }} />
                  <span className="text-xs font-mono">QuisitiveTech Pipeline Compiling...</span>
                </div>

                {/* Solution Box */}
                <div className="bg-slate-50 dark:bg-gray-950/80 rounded-xl p-4 border-l-4 border-emerald-500 shadow-inner">
                  <div className="text-emerald-600 dark:text-emerald-400 font-semibold mb-1 text-xs">// 02. QuisitiveTech Output</div>
                  <div className="text-slate-800 dark:text-gray-300">
                    <span className="text-purple-600 dark:text-purple-400">const</span> result = <span className="text-blue-600 dark:text-cyan-400">deploySolution</span>({"{"}
                    <div className="ml-4">
                      <span className="text-blue-700 dark:text-cyan-300">architecture</span>: <span className="text-emerald-600 dark:text-emerald-300">"Microservices + Next.js"</span>,<br />
                      <span className="text-blue-700 dark:text-cyan-300">security</span>: <span className="text-emerald-600 dark:text-emerald-300">"SOC2 + HIPAA Ready"</span>,<br />
                      <span className="text-blue-700 dark:text-cyan-300">status</span>: <span className="text-emerald-600 dark:text-emerald-300">"100% Production Ready"</span>
                    </div>
                    {"}"});
                  </div>
                </div>

                {/* Result Pill */}
                <div className="pt-2 text-center">
                  <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/30 px-4 py-2 rounded-xl text-emerald-600 dark:text-emerald-400 font-medium text-xs">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Engineered by QuisitiveTech</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Tech Badges below card */}
            <div className="flex flex-wrap gap-2 mt-6 justify-center">
              {techIcons.map((tech) => (
                <div 
                  key={tech.name} 
                  className="px-3.5 py-1.5 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-xl flex items-center space-x-2 border border-slate-200 dark:border-gray-800 text-xs font-medium text-slate-700 dark:text-gray-300 hover:border-blue-500/40 transition-colors shadow-sm"
                >
                  <span>{tech.icon}</span>
                  <span>{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;