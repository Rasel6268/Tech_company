"use client";
import React from "react";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
  ImageReveal,
} from "@/components/Motion/MotionPrimitives";

const DeveloperWorkShowcase = () => {
  /*
   * Replaceable engineering workflow photography:
   * Swap image URLs with authentic photos of QuisitiveTech engineers in action.
   */
  const workflows = [
    {
      discipline: "Frontend & UI",
      title: "Fast, accessible interfaces.",
      caption: "Component-driven React & Next.js apps crafted for speed.",
      image:
        "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1200&q=85",
      alt: "UI/UX designer and frontend developer reviewing interface wireframes",
      tags: ["React & Next.js", "TypeScript", "Design Systems"],
    },
    {
      discipline: "Backend & APIs",
      title: "Resilient data & services.",
      caption: "Schema-validated, load-tested APIs with full observability.",
      image:
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=85",
      alt: "Software engineer writing backend code on a laptop workstation",
      tags: ["Node.js & Python", "PostgreSQL", "GraphQL"],
    },
    {
      discipline: "Quality & Reviews",
      title: "Peer-reviewed delivery.",
      caption: "Daily architecture reviews, automated tests, and secure CI/CD.",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=85",
      alt: "Two software developers conducting a code review together",
      tags: ["Code Reviews", "Automated CI/CD", "Security"],
    },
  ];

  return (
    <section className="section-padding bg-white dark:bg-[#090e1a] border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="container-editorial">
        {/* Header */}
        <Reveal className="max-w-xl mb-10">
          <p className="eyebrow mb-2">How We Work</p>
          <h2 className="heading-section text-slate-950 dark:text-white">
            Discipline in every commit and release.
          </h2>
        </Reveal>

        {/* Three Editorial Workflow Columns */}
        <StaggerGroup
          stagger={0.1}
          className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-8"
        >
          {workflows.map((item, idx) => (
            <StaggerItem key={item.discipline} className="flex flex-col group">
              <ImageReveal
                src={item.image}
                alt={item.alt}
                className="aspect-[4/3] w-full rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 mb-4"
                imgClassName="object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                delay={idx * 0.08}
              />

              <div className="flex items-center gap-2 text-xs font-mono text-blue-700 dark:text-blue-400 mb-1.5">
                <span>0{idx + 1}</span>
                <span className="text-slate-300 dark:text-slate-700">/</span>
                <span className="uppercase tracking-wider">{item.discipline}</span>
              </div>

              <h3 className="heading-card text-slate-950 dark:text-white mb-1.5 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors duration-200">
                {item.title}
              </h3>

              <p className="body-copy text-slate-600 dark:text-slate-400 mb-4 flex-1">
                {item.caption}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-200/80 dark:border-slate-800">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-900 px-2 py-0.5 rounded-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
};

export default DeveloperWorkShowcase;
