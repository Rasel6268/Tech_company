"use client";
import React from "react";
import Link from "next/link";
import {
  FaPhoneAlt,
  FaCheckCircle,
  FaRocket,
  FaUsers,
  FaCogs,
} from "react-icons/fa";
import { ArrowRight, ShieldCheck } from "lucide-react";

const WhoWeAre = () => {
  return (
    <section className="relative bg-slate-50 dark:bg-gray-950 py-20 lg:py-28 overflow-hidden border-t border-slate-200 dark:border-gray-900 transition-colors duration-300">
      {/* Background Grid Pattern & Orbs */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0 bg-grid-pattern"></div>
      </div>

      <div className="absolute -top-20 -right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 w-11/12 max-w-7xl mx-auto px-4">
        {/* Two Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column - Content */}
          <div className="lg:col-span-7">
            {/* Section Header Badge */}
            <div className="mb-6">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full mb-4">
                <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
                <span className="text-blue-700 dark:text-cyan-400 font-semibold tracking-wider text-xs uppercase">
                  Who We Are — QuisitiveTech
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight">
                Empowering Businesses With <br className="hidden sm:inline" />
                <span className="text-gradient">Tailored Engineering</span> & <br />
                Intelligent Tech Strategy
              </h2>
            </div>

            {/* Main Description */}
            <div className="mb-8">
              <p className="text-base sm:text-lg text-slate-600 dark:text-gray-300 mb-6 leading-relaxed">
                At <span className="text-blue-600 dark:text-cyan-400 font-bold">QuisitiveTech</span>, we help startups and enterprise organizations build software that outperforms competition. From modern web architectures to custom AI agents, we deliver end-to-end technology solutions with speed, precision, and uncompromised quality.
              </p>
            </div>

            {/* Key Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {[
                {
                  icon: <FaCheckCircle className="w-5 h-5" />,
                  title: "Tailored Architecture",
                  description: "Custom software engineering built strictly around your operational needs.",
                },
                {
                  icon: <FaRocket className="w-5 h-5" />,
                  title: "Rapid Deployment",
                  description: "Agile sprints delivering functional MVPs and enterprise iterations fast.",
                },
                {
                  icon: <FaUsers className="w-5 h-5" />,
                  title: "Top 1% Engineering Talent",
                  description: "Dedicated full-stack developers, cloud architects, and UX strategists.",
                },
                {
                  icon: <FaCogs className="w-5 h-5" />,
                  title: "24/7 Managed Support",
                  description: "Continuous monitoring, security patches, and SLA-backed maintenance.",
                },
              ].map((feature, index) => (
                <div
                  key={index}
                  className="bg-white/80 dark:bg-gray-900/60 backdrop-blur-md border border-slate-200 dark:border-gray-800 rounded-xl p-5 hover:border-blue-500/40 transition-all duration-300 group shadow-sm dark:shadow-xl"
                >
                  <div className="text-blue-600 dark:text-cyan-400 mb-3 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h4 className="text-slate-900 dark:text-white font-bold text-base mb-1">
                    {feature.title}
                  </h4>
                  <p className="text-slate-500 dark:text-gray-400 text-xs leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>

            {/* CEO Signature & Direct Contact Card */}
            <div className="bg-white/90 dark:bg-gray-900/70 border border-slate-200 dark:border-gray-800 rounded-2xl p-6 backdrop-blur-md shadow-sm dark:shadow-xl">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                {/* Signature & Name */}
                <div className="flex-1">
                  <div className="text-3xl font-serif text-blue-700 dark:text-cyan-300 italic mb-2 tracking-wide font-bold">
                    Jafor Ahmed
                  </div>
                  <div className="w-32 h-0.5 bg-gradient-to-r from-blue-600 to-transparent mb-2"></div>
                  <div>
                    <div className="text-slate-900 dark:text-white font-semibold text-sm">Jafor Ahmed</div>
                    <div className="text-slate-500 dark:text-gray-400 text-xs">CEO & Founder, QuisitiveTech</div>
                  </div>
                </div>

                {/* Phone Call CTA */}
                <div className="w-full sm:w-auto">
                  <div className="flex flex-col items-center sm:items-end">
                    <div className="text-xs text-slate-500 dark:text-gray-400 mb-1">Have a quick question?</div>
                    <a 
                      href="tel:+18005550199"
                      className="px-5 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-xs sm:text-sm rounded-xl transition-all shadow-lg shadow-blue-500/20 flex items-center space-x-2"
                    >
                      <FaPhoneAlt className="w-3.5 h-3.5" />
                      <span>+1 (800) 555-0199</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Team Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden group border border-slate-200 dark:border-gray-800 shadow-2xl">
              {/* Main Image */}
              <div className="aspect-4/5 relative overflow-hidden bg-slate-900">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="QuisitiveTech Engineering Team"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 dark:from-gray-950 via-slate-950/40 dark:via-gray-950/40 to-transparent"></div>
              </div>

              {/* Floating Stat Badges */}
              <div className="absolute top-6 left-6">
                <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border border-slate-200 dark:border-gray-700/60 rounded-xl p-3.5 shadow-2xl">
                  <div className="text-2xl font-extrabold text-slate-900 dark:text-white">500+</div>
                  <div className="text-xs text-blue-600 dark:text-cyan-400 font-medium">Projects Shipped</div>
                </div>
              </div>

              <div className="absolute top-6 right-6">
                <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border border-slate-200 dark:border-gray-700/60 rounded-xl p-3.5 shadow-2xl">
                  <div className="text-2xl font-extrabold text-slate-900 dark:text-white">99.4%</div>
                  <div className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">SLA Uptime</div>
                </div>
              </div>

              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-slate-900/95 dark:bg-gray-900/95 backdrop-blur-md border border-slate-800 dark:border-gray-800 rounded-xl p-4 shadow-2xl">
                  <div className="text-sm font-bold text-white mb-1">Global Tech Excellence</div>
                  <div className="text-xs text-gray-300">Serving clients across US, Europe & Asia-Pacific</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Global CTA Button */}
        <div className="text-center mt-16">
          <Link
            href="/contact"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-base rounded-xl transition-all shadow-xl shadow-blue-500/20 hover:shadow-blue-500/40 hover:-translate-y-0.5 group"
          >
            <span>Partner With QuisitiveTech</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
