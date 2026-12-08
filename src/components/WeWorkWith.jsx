"use client";
import React, { useState, useRef } from "react";
import Link from "next/link";
import { SwitchTransition, CSSTransition } from "react-transition-group";
import { ArrowRight } from "lucide-react";
import TechnologyIcon from "../components/Shared/TechnologyIcon";
import { Reveal } from "@/components/Motion/MotionPrimitives";

export default function WeWorkWith() {
  const [activeTab, setActiveTab] = useState("frontend");
  const panelRef = useRef(null);

  const technologyCategories = [
    {
      key: "frontend",
      label: "Frontend",
      description:
        "Modern component frameworks and strongly typed tooling for responsive web applications.",
      technologies: [
        { type: "react", label: "React" },
        { type: "nextjs", label: "Next.js" },
        { type: "vue", label: "Vue.js" },
        { type: "angular", label: "Angular" },
        { type: "typescript", label: "TypeScript" },
        { type: "javascript", label: "JavaScript" },
        { type: "tailwind", label: "Tailwind CSS" },
        { type: "redux", label: "Redux" },
        { type: "sass", label: "SASS" },
      ],
    },
    {
      key: "backend",
      label: "Backend",
      description:
        "Reliable server-side runtimes and enterprise frameworks for high-throughput APIs.",
      technologies: [
        { type: "nodejs", label: "Node.js" },
        { type: "express", label: "Express.js" },
        { type: "python", label: "Python" },
        { type: "django", label: "Django" },
        { type: "java", label: "Java" },
        { type: "springboot", label: "Spring Boot" },
        { type: "nestjs", label: "NestJS" },
        { type: "laravel", label: "Laravel" },
        { type: "dotnet", label: ".NET" },
      ],
    },
    {
      key: "database",
      label: "Databases",
      description:
        "Relational, document, and in-memory data stores tuned for integrity and low latency.",
      technologies: [
        { type: "postgresql", label: "PostgreSQL" },
        { type: "mysql", label: "MySQL" },
        { type: "mongodb", label: "MongoDB" },
        { type: "redis", label: "Redis" },
        { type: "firebase", label: "Firebase" },
        { type: "prisma", label: "Prisma" },
        { type: "mongoose", label: "Mongoose" },
      ],
    },
    {
      key: "cloud",
      label: "Cloud & DevOps",
      description:
        "Container orchestration, cloud infrastructure, and automated delivery pipelines.",
      technologies: [
        { type: "aws", label: "AWS" },
        { type: "docker", label: "Docker" },
        { type: "kubernetes", label: "Kubernetes" },
        { type: "azure", label: "Azure" },
        { type: "vercel", label: "Vercel" },
        { type: "netlify", label: "Netlify" },
        { type: "jenkins", label: "Jenkins" },
        { type: "nginx", label: "Nginx" },
      ],
    },
    {
      key: "mobile",
      label: "Mobile",
      description:
        "Cross-platform and native toolchains for dependable iOS and Android experiences.",
      technologies: [
        { type: "react-native", label: "React Native" },
        { type: "flutter", label: "Flutter" },
        { type: "android", label: "Android" },
        { type: "ios", label: "iOS" },
        { type: "expo", label: "Expo" },
        { type: "capacitor", label: "Capacitor" },
      ],
    },
  ];

  const activeCategory =
    technologyCategories.find((cat) => cat.key === activeTab) ||
    technologyCategories[0];

  return (
    <section className="section-padding bg-[#f8fafc] dark:bg-[#0c1222] border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="container-editorial">
        {/* Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="eyebrow mb-2">Technology Stack</p>
            <h2 className="heading-section text-slate-950 dark:text-white">
              Proven tools built to last.
            </h2>
          </div>

          <Link href="/technologies" className="link-editorial text-sm shrink-0 group">
            <span>Full stack</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </Reveal>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 pb-6 mb-7 border-b border-slate-200 dark:border-slate-800">
          {technologyCategories.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`px-3.5 py-2 rounded-md text-xs font-medium transition-all duration-200 border active:scale-[0.98] ${
                activeTab === tab.key
                  ? "bg-slate-950 dark:bg-blue-600 text-white border-slate-950 dark:border-blue-600"
                  : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 hover:text-slate-950 dark:hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Active Category Grid powered by React Transition Group */}
        <SwitchTransition mode="out-in">
          <CSSTransition
            key={activeCategory.key}
            nodeRef={panelRef}
            timeout={{ enter: 300, exit: 180 }}
            classNames="rtg-panel"
            unmountOnExit
          >
            <div
              ref={panelRef}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5"
            >
              {activeCategory.technologies.map((tech) => (
                <div
                  key={tech.label}
                  className="bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 rounded-md px-4 py-3.5 flex items-center gap-3 hover:border-blue-600/50 transition-colors duration-200"
                >
                  <TechnologyIcon type={tech.type} size="md" />
                  <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    {tech.label}
                  </span>
                </div>
              ))}
            </div>
          </CSSTransition>
        </SwitchTransition>
      </div>
    </section>
  );
}
