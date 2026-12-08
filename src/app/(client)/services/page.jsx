import React from "react";
import ServicesGrid from "@/components/ServicesGrid";
import GlobalServiceMap from "@/components/GlobalServiceMap";
import DeveloperWorkShowcase from "@/components/DeveloperWorkShowcase";
import CTA from "@/components/Shared/CTA";

export const metadata = {
  title: "Engineering Services | QuisitiveTech",
  description:
    "Explore QuisitiveTech's software engineering services: custom web apps, mobile solutions, AI integration, and cloud DevOps.",
};

export default function ServicesPage() {
  return (
    <main className="bg-white dark:bg-[#090e1a] min-h-screen pt-32 md:pt-36">
      <div className="container-editorial pb-14 border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-3xl">
          <p className="eyebrow mb-4">Services &amp; Capabilities</p>
          <h1 className="heading-page text-slate-950 dark:text-white mb-5">
            Full-cycle software engineering for modern organizations.
          </h1>
          <p className="body-lead text-slate-600 dark:text-slate-400">
            From technical architecture consulting to full-stack product delivery, QuisitiveTech provides senior engineering capacity tailored to your roadmap.
          </p>
        </div>
      </div>

      <ServicesGrid />
      <GlobalServiceMap surface="muted" />
      <DeveloperWorkShowcase />

      <section className="section-padding bg-white dark:bg-[#090e1a]">
        <div className="container-editorial">
          <CTA
            title="Ready to scope your next software initiative?"
            description="Schedule a technical consultation with our solutions architects to review requirements, architecture, and delivery timelines."
            buttonText="Schedule Technical Call"
            buttonLink="/contact"
          />
        </div>
      </section>
    </main>
  );
}
