"use client";
import Head from "next/head";
import React from "react";
import {
  FaPhoneAlt,
  FaCheckCircle,
  FaRocket,
  FaUsers,
  FaCogs,
} from "react-icons/fa";

<Head>
  <link
    href="https://fonts.googleapis.com/css2?family=Sacramento&display=swap"
    rel="stylesheet"
  />
</Head>;

const WhoWeAre = () => {
  return (
    <section className="relative bg-gray-900 py-20 lg:py-28 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-cyan-500/20 to-transparent"></div>
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(90deg, #06b6d4 1px, transparent 1px),
                               linear-gradient(180deg, #06b6d4 1px, transparent 1px)`,
              backgroundSize: "50px 50px",
            }}
          ></div>
        </div>
      </div>

      {/* Gradient Orbs */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-linear-to-br from-cyan-500/10 to-blue-600/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-linear-to-br from-purple-500/10 to-pink-600/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Two Column Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <div>
            {/* Section Header */}
            <div className="mb-8">
              <div className="inline-flex items-center space-x-2 mb-4">
                <div className="w-3 h-0.5 bg-cyan-400"></div>
                <span className="text-cyan-400 font-semibold tracking-wider text-sm uppercase">
                  Who We Are
                </span>
                <div className="w-3 h-0.5 bg-cyan-400"></div>
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                <span className="text-cyan-400">Highly Tailored</span> IT
                <span className="block mt-2">Design, Management &</span>
                <span className="text-cyan-400">Support Services</span>
              </h2>
            </div>

            {/* Main Description */}
            <div className="mb-8">
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                <span className="text-cyan-400 font-semibold">
                  Accelerate innovation
                </span>{" "}
                with world-class tech teams. We'll match you to an entire remote
                team of incredible freelance talent for all your software
                development needs.
              </p>
            </div>

            {/* Key Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              {[
                {
                  icon: <FaCheckCircle className="w-6 h-6" />,
                  title: "Tailored Solutions",
                  description:
                    "Custom IT services designed for your specific business needs",
                },
                {
                  icon: <FaRocket className="w-6 h-6" />,
                  title: "Fast Innovation",
                  description:
                    "Accelerate your digital transformation with expert teams",
                },
                {
                  icon: <FaUsers className="w-6 h-6" />,
                  title: "Elite Talent",
                  description:
                    "Access top-tier developers, designers, and tech experts",
                },
                {
                  icon: <FaCogs className="w-6 h-6" />,
                  title: "Full Support",
                  description:
                    "End-to-end management and ongoing support services",
                },
              ].map((feature, index) => (
                <div
                  key={index}
                  className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/30 rounded-xl p-5 hover:border-cyan-500/30 transition-all group"
                >
                  <div className="text-cyan-400 mb-3 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h4 className="text-white font-semibold mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-gray-400 text-sm">{feature.description}</p>
                </div>
              ))}
            </div>

            {/* CEO Signature & Contact */}
            <div className="bg-linear-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                {/* Signature & Name */}
                <div className="flex-1">
                  <div className="mb-4">
                    <div
                      className="text-4xl font-bold text-white italic mb-1"
                      style={{
                        fontFamily: "Sacramento, cursive",
                        fontSize: "40px",
                        textTransform: "capitalize",
                        lineHeight: "normal",
                      }}
                    >
                      jafor ahmed
                    </div>
                    <div className="relative w-48 h-0.5 bg-gradient-to-r from-cyan-400 to-transparent mb-2"></div>
                  </div>
                  <div>
                    <div className="text-gray-400 text-sm mb-1">
                      CEO, Techwix
                    </div>
                    <div className="text-white font-semibold">Jafor Ahmed</div>
                  </div>
                </div>

                {/* Phone Call CTA */}
                <div className="text-center">
                  <div className="inline-flex flex-col items-center">
                    <div className="mb-3">
                      <div className="w-16 h-16 bg-linear-to-br from-cyan-500/20 to-blue-600/20 rounded-full flex items-center justify-center border border-cyan-500/30">
                        <FaPhoneAlt className="w-8 h-8 text-cyan-400" />
                      </div>
                    </div>
                    <div className="text-white font-bold text-xl mb-2">
                      01415230896
                    </div>
                    <button className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold rounded-lg hover:from-cyan-700 hover:to-blue-700 transition-all shadow-lg shadow-cyan-500/20 flex items-center justify-center group">
                      <span>Call to Ask Any Question</span>
                      <svg
                        className="w-5 h-5 ml-2 transform group-hover:scale-110 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        ></path>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="relative">
            {/* Main Image Container */}
            <div className="relative rounded-2xl overflow-hidden group">
              {/* Main Image */}
              <div className="aspect-4/5 relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Tech Team Collaboration"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-gray-900/80 via-gray-900/40 to-transparent"></div>
                {/* Grid Pattern Overlay */}
                <div className="absolute inset-0 opacity-10">
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage: `linear-gradient(90deg, #06b6d4 1px, transparent 1px),
                                       linear-gradient(180deg, #06b6d4 1px, transparent 1px)`,
                      backgroundSize: "40px 40px",
                    }}
                  ></div>
                </div>
              </div>

              {/* Floating Stats Cards */}
              <div className="absolute top-6 left-6">
                <div className="bg-gradient-to-br from-cyan-600/90 to-blue-600/90 backdrop-blur-sm rounded-xl p-4 shadow-2xl transform -rotate-3">
                  <div className="text-3xl font-bold text-white">500+</div>
                  <div className="text-sm text-cyan-100">
                    Projects Delivered
                  </div>
                </div>
              </div>

              <div className="absolute top-6 right-6">
                <div className="bg-gradient-to-br from-purple-600/90 to-pink-600/90 backdrop-blur-sm rounded-xl p-4 shadow-2xl transform rotate-3">
                  <div className="text-3xl font-bold text-white">98%</div>
                  <div className="text-sm text-purple-100">
                    Client Satisfaction
                  </div>
                </div>
              </div>

              <div className="absolute bottom-6 left-6">
                <div className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-sm rounded-xl p-4 shadow-2xl border border-gray-700/50">
                  <div className="text-xl font-bold text-white mb-2">
                    Global Reach
                  </div>
                  <div className="text-sm text-gray-300">
                    Team across 20+ countries
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 rounded-full blur-xl"></div>
            <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-gradient-to-br from-purple-500/10 to-pink-600/10 rounded-full blur-xl"></div>
          </div>
        </div>

     

        {/* CTA Button */}
        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold rounded-lg hover:from-cyan-700 hover:to-blue-700 transition-all shadow-lg shadow-cyan-500/20 flex items-center justify-center mx-auto group">
            <span>Start Your Digital Transformation</span>
            <svg
              className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              ></path>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
