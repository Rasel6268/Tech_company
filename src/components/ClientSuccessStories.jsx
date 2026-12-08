"use client";
import React from "react";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/Motion/MotionPrimitives";

const ClientSuccessStories = () => {
  const clientStories = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "CEO, TechStart Inc.",
      monogram: "TS",
      context: "Headless E-Commerce",
      quote:
        "QuisitiveTech simplified our checkout flow and left our team with a clean codebase we can confidently scale.",
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "CTO, HealthTech Pro",
      monogram: "HT",
      context: "Telehealth & AI Triage",
      quote:
        "They mastered our compliance needs and kept delivery transparent from the first review through launch.",
    },
    {
      id: 3,
      name: "Emma Rodriguez",
      role: "VP of Product, FinFlow",
      monogram: "FF",
      context: "Mobile Application",
      quote:
        "Direct communication from design to App Store release. Our mobile app now matches our enterprise standards.",
    },
    {
      id: 4,
      name: "David Park",
      role: "VP of Operations, CloudScale",
      monogram: "CS",
      context: "Cloud & Kubernetes",
      quote:
        "They executed our multi-tenant cloud migration methodically with zero unplanned customer downtime.",
    },
  ];

  return (
    <section className="section-padding bg-white dark:bg-[#090e1a] border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="container-editorial">
        {/* Header */}
        <Reveal className="max-w-xl mb-10">
          <p className="eyebrow mb-2">Client Perspectives</p>
          <h2 className="heading-section text-slate-950 dark:text-white">
            Trusted by founders and product leaders.
          </h2>
        </Reveal>

        {/* Clean 2x2 Editorial Grid */}
        <StaggerGroup
          stagger={0.08}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {clientStories.map((story) => (
            <StaggerItem key={story.id}>
              <blockquote className="bg-[#f8fafc] dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors duration-200 rounded-lg p-6 flex flex-col justify-between h-full">
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-blue-700 dark:text-blue-400 mb-3">
                    {story.context}
                  </div>

                  <p className="text-[15px] leading-relaxed text-slate-800 dark:text-slate-200 mb-6">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                </div>

                <footer className="flex items-center gap-3 pt-4 border-t border-slate-200/80 dark:border-slate-800">
                  <div className="w-9 h-9 rounded-md bg-slate-950 dark:bg-slate-800 text-white font-mono text-xs font-semibold flex items-center justify-center shrink-0">
                    {story.monogram}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-950 dark:text-white">
                      {story.name}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {story.role}
                    </div>
                  </div>
                </footer>
              </blockquote>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
};

export default ClientSuccessStories;
