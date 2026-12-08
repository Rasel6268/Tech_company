"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
  ImageReveal,
} from "@/components/Motion/MotionPrimitives";

const WhoWeAre = () => {
  const pillars = [
    {
      index: "01",
      title: "Architecture-First",
      description: "Clean system design and maintainable code built to scale.",
    },
    {
      index: "02",
      title: "Senior Squads",
      description: "Dedicated engineers and designers embedded with your team.",
    },
    {
      index: "03",
      title: "Weekly Sprints",
      description: "Transparent releases and CI/CD from discovery to launch.",
    },
    {
      index: "04",
      title: "Lifecycle SLA",
      description: "Ongoing observability, security updates, and support.",
    },
  ];

  return (
    <section className="section-padding bg-[#f8fafc] dark:bg-[#0c1222] border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Narrative & Pillars */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow mb-3">Who We Are</p>

              <h2 className="heading-section text-slate-950 dark:text-white mb-4">
                Built on engineering craft and clarity.
              </h2>

              <p className="body-lead text-slate-600 dark:text-slate-400 mb-8 max-w-xl">
                We help startups and enterprises ship dependable cloud, web, and mobile software without friction.
              </p>
            </Reveal>

            {/* 2x2 Architectural Pillar Grid */}
            <StaggerGroup
              stagger={0.07}
              className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-6 border-t border-slate-200 dark:border-slate-800 mb-8"
            >
              {pillars.map((pillar) => (
                <StaggerItem key={pillar.index}>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="font-mono text-xs text-blue-700 dark:text-blue-400">
                      {pillar.index}
                    </span>
                    <h3 className="text-base font-semibold text-slate-950 dark:text-white">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="body-copy text-slate-600 dark:text-slate-400">
                    {pillar.description}
                  </p>
                </StaggerItem>
              ))}
            </StaggerGroup>

            {/* Founder Note & Direct Line */}
            <Reveal
              delay={0.1}
              className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
            >
              <div>
                <div
                  className="text-3xl text-slate-900 dark:text-slate-100 leading-none mb-1"
                  style={{ fontFamily: "var(--font-sacramento), cursive" }}
                >
                  Jafor Ahmed
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Founder &amp; CEO, QuisitiveTech
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="tel:+18005550199"
                  className="inline-flex items-center gap-2 px-3.5 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-sm font-medium text-slate-900 dark:text-white hover:border-blue-600 transition-all duration-200 active:scale-[0.985]"
                >
                  <Phone className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
                  <span>+1 (800) 555-0199</span>
                </a>
                <Link href="/about" className="link-editorial text-sm group">
                  <span>About us</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Authentic Local Office Photo */}
          <div className="lg:col-span-5">
            <ImageReveal
              src="/1037.jpg"
              alt="Senior software architect reviewing project plans at QuisitiveTech"
              className="aspect-[4/5] w-full rounded-lg bg-slate-200 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-800"
              imgClassName="object-center"
              parallax
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
