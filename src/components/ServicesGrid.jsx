"use client";
import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Code2,
  Smartphone,
  Cpu,
  Cloud,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { Reveal } from "@/components/Motion/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

const ServicesGrid = () => {
  const gridRef = useRef(null);

  const services = [
    {
      index: "01",
      title: "Web Platforms",
      description:
        "Fast SaaS apps, portals, and e-commerce engineered with React and Next.js.",
      icon: Code2,
      capabilities: ["Next.js & React", "APIs & GraphQL", "Performance"],
    },
    {
      index: "02",
      title: "Mobile Apps",
      description:
        "Responsive iOS and Android apps built for offline reliability and speed.",
      icon: Smartphone,
      capabilities: ["React Native", "Flutter", "iOS & Android"],
    },
    {
      index: "03",
      title: "AI & Automation",
      description:
        "Practical LLM, RAG, and workflow automation grounded in your data.",
      icon: Cpu,
      capabilities: ["LLM & RAG", "Workflow AI", "Analytics"],
    },
    {
      index: "04",
      title: "Cloud & DevOps",
      description:
        "Resilient cloud infrastructure, containers, and zero-downtime CI/CD.",
      icon: Cloud,
      capabilities: ["AWS & Azure", "Kubernetes", "CI/CD"],
    },
    {
      index: "05",
      title: "UI/UX Design",
      description:
        "Clean interfaces, Figma design systems, and interactive prototypes.",
      icon: Layers,
      capabilities: ["Design Systems", "Prototyping", "Accessibility"],
    },
    {
      index: "06",
      title: "Modernization",
      description:
        "Incremental monolith migration, API integrations, and security audits.",
      icon: ShieldCheck,
      capabilities: ["Cloud Migration", "SOC2 / HIPAA", "24/7 SLA"],
    },
  ];

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".service-card-gsap",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".service-divider-gsap",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.85,
          stagger: 0.07,
          ease: "power3.out",
          transformOrigin: "left center",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section-padding bg-white dark:bg-[#090e1a] border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="container-editorial">
        {/* Editorial Section Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="eyebrow mb-2">What We Build</p>
            <h2 className="heading-section text-slate-950 dark:text-white">
              End-to-end software engineering.
            </h2>
          </div>
          <Link href="/services" className="link-editorial text-sm shrink-0 group">
            <span>All services</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </Reveal>

        {/* Compact Three-Column Editorial Grid powered by GSAP ScrollTrigger */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-0 border-t border-slate-200 dark:border-slate-800"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.index}
                className="service-card-gsap relative py-7 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs text-slate-400 dark:text-slate-500">
                      {service.index}
                    </span>
                    <div className="w-9 h-9 rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-blue-700 dark:text-blue-400 transition-colors duration-200 group-hover:border-blue-600/50 group-hover:bg-blue-50 dark:group-hover:bg-blue-950/40">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="heading-card text-slate-950 dark:text-white mb-2 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors duration-200">
                    {service.title}
                  </h3>

                  <p className="body-copy text-slate-600 dark:text-slate-400 mb-4">
                    {service.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {service.capabilities.map((cap) => (
                    <span
                      key={cap}
                      className="px-2 py-0.5 text-xs text-slate-600 dark:text-slate-300 bg-slate-100/80 dark:bg-slate-800/70 rounded-sm border border-slate-200/70 dark:border-slate-700/60"
                    >
                      {cap}
                    </span>
                  ))}
                </div>

                {/* Animated hairline divider */}
                <span
                  aria-hidden="true"
                  className="service-divider-gsap absolute bottom-0 left-0 right-0 h-px bg-slate-200 dark:bg-slate-800"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
