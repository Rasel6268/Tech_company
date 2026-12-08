import React from "react";
import CTA from "@/components/Shared/CTA";
import CultureGallery from "@/components/CultureGallery";
import { Globe, Code2, Heart, ShieldCheck, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Careers | QuisitiveTech",
  description:
    "Join QuisitiveTech's engineering team. Explore open roles in full-stack development, AI engineering, DevOps, and product design.",
};

export default function CareersPage() {
  const openRoles = [
    {
      title: "Senior Full-Stack Engineer (Next.js / Node.js)",
      department: "Engineering",
      location: "Remote / San Francisco",
      type: "Full-Time",
    },
    {
      title: "AI & Machine Learning Solutions Engineer",
      department: "AI Engineering",
      location: "Remote",
      type: "Full-Time",
    },
    {
      title: "Lead UI/UX Product Designer",
      department: "Design",
      location: "Remote / London",
      type: "Full-Time",
    },
    {
      title: "DevOps & Cloud Security Architect",
      department: "Infrastructure",
      location: "Remote",
      type: "Full-Time",
    },
  ];

  const benefits = [
    {
      icon: Globe,
      title: "Flexible Hybrid & Remote",
      desc: "Work from our San Francisco studio or remotely with async-friendly engineering schedules.",
    },
    {
      icon: Code2,
      title: "High-Craft Engineering",
      desc: "Work directly on modern React, Next.js, distributed cloud, and applied AI systems.",
    },
    {
      icon: Heart,
      title: "Health & Learning Stipend",
      desc: "Comprehensive health benefits plus an annual budget for conferences, books, and courses.",
    },
    {
      icon: ShieldCheck,
      title: "Transparent Compensation",
      desc: "Competitive market salaries, clear progression ladders, and performance incentives.",
    },
  ];

  return (
    <main className="bg-white dark:bg-[#090e1a] min-h-screen pt-32 md:pt-36">
      <div className="container-editorial pb-14 border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-3xl">
          <p className="eyebrow mb-4">Careers at QuisitiveTech</p>
          <h1 className="heading-page text-slate-950 dark:text-white mb-5">
            Build meaningful software with people who value craft.
          </h1>
          <p className="body-lead text-slate-600 dark:text-slate-400">
            We are always looking for thoughtful engineers, architects, and product designers who take pride in shipping dependable work.
          </p>
        </div>
      </div>

      {/* Benefits */}
      <section className="section-padding bg-[#f8fafc] dark:bg-[#0c1222] border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="container-editorial">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {benefits.map((perk) => {
              const Icon = perk.icon;
              return (
                <div
                  key={perk.title}
                  className="bg-white dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 rounded-lg p-6"
                >
                  <div className="w-9 h-9 rounded-md bg-slate-100 dark:bg-slate-800 text-blue-700 dark:text-blue-400 flex items-center justify-center mb-4">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-950 dark:text-white mb-2">
                    {perk.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {perk.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Open Positions */}
          <div>
            <h2 className="text-2xl font-semibold text-slate-950 dark:text-white mb-6">
              Open Positions
            </h2>
            <div className="bg-white dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 rounded-lg divide-y divide-slate-200/80 dark:divide-slate-800">
              {openRoles.map((role) => (
                <div
                  key={role.title}
                  className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <h3 className="text-base font-semibold text-slate-950 dark:text-white mb-1">
                      {role.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-mono text-blue-700 dark:text-blue-400">
                        {role.department}
                      </span>
                      <span>·</span>
                      <span>{role.location}</span>
                      <span>·</span>
                      <span>{role.type}</span>
                    </div>
                  </div>

                  <a
                    href="mailto:careers@quisitivetech.com"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-slate-950 dark:bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded-md transition-colors shrink-0"
                  >
                    <span>Apply Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CultureGallery />

      <section className="section-padding bg-white dark:bg-[#090e1a]">
        <div className="container-editorial">
          <CTA
            title="Don't see your exact role?"
            description="Send your resume and GitHub or portfolio link to careers@quisitivetech.com—we review every application personally."
            buttonText="Send Open Application"
            buttonLink="mailto:careers@quisitivetech.com"
          />
        </div>
      </section>
    </main>
  );
}
