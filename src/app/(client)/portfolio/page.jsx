import React from "react";
import RecentProjects from "@/components/RecentProjects";
import CTA from "@/components/Shared/CTA";

export const metadata = {
  title: "Portfolio & Case Studies | QuisitiveTech",
  description: "Browse QuisitiveTech's portfolio of web platforms, mobile apps, AI solutions, and cloud architectures.",
};

export default function PortfolioPage() {
  return (
    <div className="bg-gray-950 min-h-screen text-white pt-24">
      {/* Banner */}
      <div className="w-11/12 max-w-7xl mx-auto px-4 text-center py-12">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-4">
          <span className="text-cyan-400 font-semibold tracking-wider text-xs uppercase">
            QuisitiveTech Portfolio
          </span>
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6">
          Our Proven <span className="text-gradient">Work & Products</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
          Detailed look into real digital platforms engineered by QuisitiveTech with measurable business outcomes.
        </p>
      </div>

      <RecentProjects />

      <div className="py-20 w-11/12 max-w-7xl mx-auto px-4">
        <CTA
          title="Have a Vision You Want to Build?"
          description="Let's turn your concept into QuisitiveTech's next featured success story."
          buttonText="Start Your Project"
          buttonLink="/contact"
        />
      </div>
    </div>
  );
}
