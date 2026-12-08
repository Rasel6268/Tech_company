import React from "react";
import WeWorkWith from "@/components/WeWorkWith";
import TechStack from "@/components/Shared/TechStack";
import CTA from "@/components/Shared/CTA";

export const metadata = {
  title: "Technologies & Stack | QuisitiveTech",
  description:
    "Discover QuisitiveTech's production technology stack across React, Next.js, Node.js, Python AI, AWS, and mobile engineering.",
};

export default function TechnologiesPage() {
  return (
    <main className="bg-white dark:bg-[#090e1a] min-h-screen pt-32 md:pt-36">
      <div className="container-editorial pb-14 border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-3xl">
          <p className="eyebrow mb-4">Technologies</p>
          <h1 className="heading-page text-slate-950 dark:text-white mb-5">
            Battle-tested tools selected for maintainability and scale.
          </h1>
          <p className="body-lead text-slate-600 dark:text-slate-400">
            We choose technologies with strong ecosystems, clear upgrade paths, and proven production performance.
          </p>
        </div>
      </div>

      <WeWorkWith />
      <TechStack />

      <section className="section-padding bg-white dark:bg-[#090e1a]">
        <div className="container-editorial">
          <CTA
            title="Need specialized engineering expertise?"
            description="We match your roadmap with senior engineers experienced in your target stack and cloud environment."
            buttonText="Discuss Your Requirements"
            buttonLink="/contact"
          />
        </div>
      </section>
    </main>
  );
}
