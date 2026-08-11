import React from "react";
import ClientSuccessStories from "@/components/ClientSuccessStories";
import RecentProjects from "@/components/RecentProjects";
import CTA from "@/components/Shared/CTA";

export const metadata = {
  title: "Case Studies | QuisitiveTech",
  description: "Read in-depth case studies showcasing client ROI, operational efficiency gains, and QuisitiveTech engineering solutions.",
};

export default function CaseStudiesPage() {
  return (
    <div className="bg-gray-950 min-h-screen text-white pt-24">
      {/* Banner */}
      <div className="w-11/12 max-w-7xl mx-auto px-4 text-center py-12">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-4">
          <span className="text-cyan-400 font-semibold tracking-wider text-xs uppercase">
            Client ROI & Metrics
          </span>
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6">
          Quantified Client <span className="text-gradient">Case Studies</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
          Real numbers, real speed, and real revenue acceleration delivered by QuisitiveTech software development teams.
        </p>
      </div>

      <ClientSuccessStories />
      <RecentProjects />

      <div className="py-20 w-11/12 max-w-7xl mx-auto px-4">
        <CTA
          title="Want Similar Growth Results For Your Brand?"
          description="Schedule a consultation to explore how QuisitiveTech can optimize your software architecture."
          buttonText="Schedule Strategy Session"
          buttonLink="/contact"
        />
      </div>
    </div>
  );
}
