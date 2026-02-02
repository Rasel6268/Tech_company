"use client"
import React, { useState } from "react";
import TechnologyIcon from "../components/Shared/TechnologyIcon"; // Make sure this component exists

export default function WeWorkWith() {
  const [activeTab, setActiveTab] = useState("frontend");

  const technologyCategories = [
    {
      key: "frontend",
      label: "Frontend",
      icon: "💻",
      description: "Modern frameworks and libraries for building user interfaces",
      technologies: [
        { type: "react", label: "React" },
        { type: "nextjs", label: "Next.js" },
        { type: "vue", label: "Vue.js" },
        { type: "angular", label: "Angular" },
        { type: "typescript", label: "TypeScript" },
        { type: "javascript", label: "JavaScript" },
        { type: "tailwind", label: "Tailwind CSS" },
        { type: "bootstrap", label: "Bootstrap" },
        { type: "redux", label: "Redux" },
        { type: "sass", label: "SASS" }
      ]
    },
    {
      key: "backend",
      label: "Backend",
      icon: "⚙️",
      description: "Server-side technologies and frameworks",
      technologies: [
        { type: "nodejs", label: "Node.js" },
        { type: "express", label: "Express.js" },
        { type: "python", label: "Python" },
        { type: "django", label: "Django" },
        { type: "java", label: "Java" },
        { type: "springboot", label: "Spring Boot" },
        { type: "php", label: "PHP" },
        { type: "laravel", label: "Laravel" },
        { type: "nestjs", label: "NestJS" },
        { type: "dotnet", label: ".NET" }
      ]
    },
    {
      key: "database",
      label: "Databases",
      icon: "🗄️",
      description: "Data storage and management solutions",
      technologies: [
        { type: "postgresql", label: "PostgreSQL" },
        { type: "mysql", label: "MySQL" },
        { type: "mongodb", label: "MongoDB" },
        { type: "redis", label: "Redis" },
        { type: "firebase", label: "Firebase" },
        { type: "prisma", label: "Prisma" },
        { type: "mongoose", label: "Mongoose" }
      ]
    },
    {
      key: "cloud",
      label: "Cloud & DevOps",
      icon: "☁️",
      description: "Cloud platforms and DevOps tools",
      technologies: [
        { type: "aws", label: "AWS" },
        { type: "docker", label: "Docker" },
        { type: "kubernetes", label: "Kubernetes" },
        { type: "azure", label: "Azure" },
        { type: "vercel", label: "Vercel" },
        { type: "netlify", label: "Netlify" },
        { type: "heroku", label: "Heroku" },
        { type: "jenkins", label: "Jenkins" },
        { type: "nginx", label: "Nginx" }
      ]
    },
    {
      key: "mobile",
      label: "Mobile",
      icon: "📱",
      description: "Cross-platform and native mobile technologies",
      technologies: [
        { type: "react-native", label: "React Native" },
        { type: "flutter", label: "Flutter" },
        { type: "android", label: "Android" },
        { type: "ios", label: "iOS" },
        { type: "expo", label: "Expo" },
        { type: "ionic", label: "Ionic" },
        { type: "capacitor", label: "Capacitor" }
      ]
    }
  ];

  const activeCategory = technologyCategories.find(cat => cat.key === activeTab);

  const renderTechnologyContent = () => {
    if (!activeCategory) return null;

    return (
      <div className="animate-fadeIn">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-2xl">{activeCategory.icon}</span>
            <h3 className="text-2xl font-bold text-white">{activeCategory.label}</h3>
            <div className="ml-auto px-3 py-1 bg-cyan-500/20 rounded-full">
              <span className="text-cyan-400 text-sm font-medium">
                {activeCategory.technologies.length} technologies
              </span>
            </div>
          </div>
          <p className="text-gray-400">{activeCategory.description}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {activeCategory.technologies.map((tech, index) => (
            <div
              key={index}
              className="group relative bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-xl p-4 flex flex-col items-center transition-all duration-300 hover:border-cyan-500/50 hover:bg-gray-800/70 hover:shadow-lg hover:shadow-cyan-500/5"
            >
              <div className="mb-3">
                <TechnologyIcon 
                  type={tech.type} 
                  size="lg"
                  className="group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <span className="text-sm font-medium text-gray-300 text-center group-hover:text-white transition-colors">
                {tech.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="relative min-h-screen py-20 overflow-hidden bg-gray-900">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent"></div>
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
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-gradient-to-br from-purple-500/10 to-pink-600/10 rounded-full blur-3xl"></div>
      
      <div className="relative z-10 container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 mb-6">
            <div className="w-6 h-0.5 bg-cyan-400"></div>
            <span className="text-cyan-400 font-semibold tracking-wider text-sm uppercase">
              Our Technology Stack
            </span>
            <div className="w-6 h-0.5 bg-cyan-400"></div>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Technologies We
            <span className="text-cyan-400 block mt-2">Work With</span>
          </h1>
          
          <p className="text-lg text-gray-300 mb-10 max-w-3xl mx-auto">
            Explore our comprehensive technology expertise across different domains. 
            Click on any category to see the specific technologies we specialize in.
          </p>
        </div>

        {/* Technology Tabs */}
        <div className="flex flex-wrap gap-3 mb-8">
          {technologyCategories.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full border transition-all duration-300 ${
                activeTab === tab.key
                  ? "bg-gradient-to-r from-cyan-600 to-blue-600 text-white border-transparent shadow-lg shadow-cyan-500/20"
                  : "border-cyan-500/30 text-gray-300 hover:bg-cyan-500/10 hover:border-cyan-500/50"
              }`}
            >
              <span>{tab.icon}</span>
              <span className="font-medium">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/30 rounded-2xl p-6 md:p-8 mb-16">
          {renderTechnologyContent()}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/30 rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-cyan-400 mb-2">
              {technologyCategories.reduce((acc, cat) => acc + cat.technologies.length, 0)}+
            </div>
            <div className="text-gray-300">Technologies</div>
          </div>
          <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/30 rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-cyan-400 mb-2">
              {technologyCategories.length}
            </div>
            <div className="text-gray-300">Categories</div>
          </div>
          <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/30 rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-cyan-400 mb-2">100+</div>
            <div className="text-gray-300">Projects</div>
          </div>
          <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/30 rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-cyan-400 mb-2">24/7</div>
            <div className="text-gray-300">Support</div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="max-w-3xl mx-auto">
          <div className="relative overflow-hidden rounded-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10"></div>
            <div className="relative bg-gray-900/80 backdrop-blur-sm p-8 text-center">
              <h3 className="text-2xl font-bold text-white mb-4">
                Ready to Build with Modern Technologies?
              </h3>
              <p className="text-gray-300 mb-8">
                Our team of experts is ready to help you leverage the right 
                technology stack for your next project.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold rounded-lg hover:from-cyan-700 hover:to-blue-700 transition-all shadow-lg shadow-cyan-500/20">
                  Start Your Project
                </button>
                <button className="px-8 py-3 bg-gray-800/70 backdrop-blur-sm border border-gray-700 text-white font-semibold rounded-lg hover:bg-gray-800 hover:border-cyan-500 transition-all">
                  Schedule a Consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}