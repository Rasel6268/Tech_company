import React from "react";
import RecentProjects from "@/components/RecentProjects";
import ClientRelationships from "@/components/ClientRelationships";
import ClientSuccessStories from "@/components/ClientSuccessStories";
import CTA from "@/components/Shared/CTA";

export const metadata = {
  title: "Case Studies | QuisitiveTech",
  description:
    "Explore QuisitiveTech case studies detailing technical challenges, delivered architectures, and client outcomes.",
};

export default function CaseStudiesPage() {
  return (
    <main className="bg-white dark:bg-[#090e1a] min-h-screen pt-6 md:pt-6">
      <RecentProjects />
      <ClientRelationships />
      <ClientSuccessStories />

      <section className="section-padding bg-white dark:bg-[#090e1a]">
        <div className="container-editorial">
          <CTA
            title="Want to discuss your architecture challenges?"
            description="Book a strategy session with our engineering leads to explore pragmatic options for your product."
            buttonText="Schedule Strategy Session"
            buttonLink="/contact"
          />
        </div>
      </section>
    </main>
  );
}
