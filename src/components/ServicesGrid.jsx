"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight, Code, Smartphone, Bot, Cloud, Palette, Cpu, Sparkles } from "lucide-react";

const ServicesGrid = () => {
  const services = [
    {
      title: "Custom Web Applications",
      description: "High-speed, scalable web platforms built using modern React, Next.js, and cloud microservices.",
      icon: <Code className="w-7 h-7 text-cyan-400" />,
      features: ["Next.js & React 19", "Node.js & GraphQL", "Serverless API Design", "Sub-second Page Speeds"],
      color: "from-cyan-500/20 to-blue-600/20",
      borderColor: "group-hover:border-cyan-500/50",
    },
    {
      title: "Mobile App Engineering",
      description: "Native and cross-platform mobile apps delivering smooth 60fps UX across iOS and Android.",
      icon: <Smartphone className="w-7 h-7 text-purple-400" />,
      features: ["React Native & Flutter", "Biometric Authentication", "Offline Synchronization", "App Store Publishing"],
      color: "from-purple-500/20 to-pink-600/20",
      borderColor: "group-hover:border-purple-500/50",
    },
    {
      title: "AI & Machine Learning",
      description: "Custom AI agents, LLM integrations, predictive analytics, and automated workflow intelligence.",
      icon: <Bot className="w-7 h-7 text-emerald-400" />,
      features: ["LLM & OpenAI Fine-tuning", "RAG & Vector Databases", "Computer Vision", "Process Automation"],
      color: "from-emerald-500/20 to-teal-600/20",
      borderColor: "group-hover:border-emerald-500/50",
    },
    {
      title: "Cloud & DevOps Architecture",
      description: "Resilient cloud infrastructure setup, Kubernetes orchestration, and automated CI/CD pipelines.",
      icon: <Cloud className="w-7 h-7 text-amber-400" />,
      features: ["AWS, Azure & GCP", "Docker & Kubernetes", "Infrastructure as Code", "Zero-Downtime Deploys"],
      color: "from-amber-500/20 to-orange-600/20",
      borderColor: "group-hover:border-amber-500/50",
    },
    {
      title: "UI/UX & Product Design",
      description: "Human-centric interface design, wireframing, interactive prototyping, and design systems.",
      icon: <Palette className="w-7 h-7 text-pink-400" />,
      features: ["User Journey Mapping", "Design Systems & Figma", "Interactive Prototypes", "Usability Testing"],
      color: "from-pink-500/20 to-rose-600/20",
      borderColor: "group-hover:border-pink-500/50",
    },
    {
      title: "Digital Transformation",
      description: "Modernize legacy software monoliths into cloud-native microservices with enhanced security.",
      icon: <Cpu className="w-7 h-7 text-blue-400" />,
      features: ["Monolith Migration", "API Integrations", "Security Audit & Compliance", "24/7 Operations"],
      color: "from-blue-500/20 to-indigo-600/20",
      borderColor: "group-hover:border-blue-500/50",
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-gray-950 border-t border-gray-900">
      <div className="w-11/12 max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-400 font-semibold tracking-wider text-xs uppercase">
              Core Capabilities
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-6">
            Engineering Solutions Designed For <span className="text-gradient">Scale</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            From technical strategy to full-stack execution, QuisitiveTech builds robust digital products tailored to your goals.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`bg-gray-900/60 backdrop-blur-md rounded-2xl p-7 border border-gray-800 transition-all duration-300 group hover:-translate-y-1 shadow-xl hover:shadow-cyan-500/5 flex flex-col justify-between ${service.borderColor}`}
            >
              <div>
                <div className={`w-14 h-14 bg-gradient-to-br ${service.color} border border-gray-800 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  {service.icon}
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                  {service.description}
                </p>

                <div className="space-y-2.5 mb-8 border-t border-gray-800/80 pt-5">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center text-xs text-gray-300">
                      <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full mr-2.5 shrink-0"></span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Link
                  href="/services"
                  className="inline-flex items-center text-xs font-semibold text-cyan-400 group-hover:text-cyan-300 transition-colors"
                >
                  <span>Explore Service Details</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;