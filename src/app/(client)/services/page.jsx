import React from "react";
import ServicesGrid from "@/components/ServicesGrid";
import ProjectEstimator from "@/components/ProjectEstimator";
import CTA from "@/components/Shared/CTA";

export const metadata = {
  title: "Engineering Services | QuisitiveTech",
  description: "Explore QuisitiveTech's software engineering services: custom web apps, mobile solutions, AI integration, and cloud DevOps.",
};

export default function ServicesPage() {
  return (
    <div className="bg-gray-950 min-h-screen text-white pt-24">
      {/* Header Banner */}
      <div className="w-11/12 max-w-7xl mx-auto px-4 text-center py-16">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-4">
          <span className="text-cyan-400 font-semibold tracking-wider text-xs uppercase">
            Services & Expertise
          </span>
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6">
          Full-Cycle Digital <span className="text-gradient">Engineering Services</span>
        </h1>
        <p className="text-gray-400 max-w-3xl mx-auto text-base sm:text-lg leading-relaxed">
          From strategic architecture consulting to agile full-stack development, QuisitiveTech delivers high-velocity solutions for scaling startups and enterprises.
        </p>
      </div>

      <ServicesGrid />

      <ProjectEstimator />

      <div className="py-20 w-11/12 max-w-7xl mx-auto px-4">
        <CTA
          title="Ready to Build Your Custom Software Solution?"
          description="Schedule a 1-on-1 strategy call with our lead solutions architect to discuss technical requirements."
          buttonText="Schedule Technical Call"
          buttonLink="/contact"
        />
      </div>
    </div>
  );
}
