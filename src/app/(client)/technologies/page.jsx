import React from "react";
import WeWorkWith from "@/components/WeWorkWith";
import TechStack from "@/components/Shared/TechStack";
import CTA from "@/components/Shared/CTA";

export const metadata = {
  title: "Technologies & Tech Stack | QuisitiveTech",
  description: "Discover QuisitiveTech's technology stack across React, Next.js, Node.js, Python AI, AWS, and Flutter.",
};

export default function TechnologiesPage() {
  return (
    <div className="bg-gray-950 min-h-screen text-white pt-24">
      <WeWorkWith />
      <TechStack />
      <div className="py-20 w-11/12 max-w-7xl mx-auto px-4">
        <CTA
          title="Looking for Specific Tech Expertise?"
          description="We match your project with senior engineers specializing in React, Next.js, AI, and Cloud Architecture."
          buttonText="Discuss Your Tech Requirements"
          buttonLink="/contact"
        />
      </div>
    </div>
  );
}
