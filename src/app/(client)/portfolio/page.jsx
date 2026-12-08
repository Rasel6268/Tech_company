import React from "react";
import RecentProjects from "@/components/RecentProjects";
import CTA from "@/components/Shared/CTA";

export const metadata = {
  title: "Portfolio | QuisitiveTech",
  description:
    "Browse QuisitiveTech's portfolio of web platforms, mobile apps, AI solutions, and enterprise cloud architectures.",
};

export default function PortfolioPage() {
  return (
    <main className="bg-white dark:bg-[#090e1a] min-h-screen pt-32 md:pt-36">
      <div className="container-editorial pb-14 border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-3xl">
          <p className="eyebrow mb-4">Portfolio</p>
          <h1 className="heading-page text-slate-950 dark:text-white mb-5">
            Production software delivered across regulated and high-growth industries.
          </h1>
          <p className="body-lead text-slate-600 dark:text-slate-400">
            Explore selected web platforms, mobile applications, and cloud modernization engagements built by QuisitiveTech.
          </p>
        </div>
      </div>

      <RecentProjects />

      <section className="section-padding bg-white dark:bg-[#090e1a]">
        <div className="container-editorial">
          <CTA
            title="Have a software product in mind?"
            description="Share your technical goals with our team and we will outline a clear architecture and delivery plan."
            buttonText="Start Your Project"
            buttonLink="/contact"
          />
        </div>
      </section>
    </main>
  );
}
