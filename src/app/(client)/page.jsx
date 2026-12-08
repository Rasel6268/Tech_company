import HeroSection from "@/components/HeroSection";
import WhoWeAre from "@/components/WhoWeAre";
import ServicesGrid from "@/components/ServicesGrid";
import GlobalServiceMap from "@/components/GlobalServiceMap";
import WorkspaceShowcase from "@/components/WorkspaceShowcase";
import DeveloperWorkShowcase from "@/components/DeveloperWorkShowcase";
import RecentProjects from "@/components/RecentProjects";
import Leadership from "@/components/Shared/Leadership";
import ClientRelationships from "@/components/ClientRelationships";
import ClientSuccessStories from "@/components/ClientSuccessStories";
import WeWorkWith from "@/components/WeWorkWith";
import CultureGallery from "@/components/CultureGallery";
import FloatingCTA from "@/components/Shared/FloatingCTA";

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-[#090e1a] text-slate-950 dark:text-slate-100">
      {/* 1. Company Introduction */}
      <HeroSection />

      {/* 2. Who We Are */}
      <WhoWeAre />

      {/* 3. What We Build — Engineering Services */}
      <ServicesGrid />

      {/* 4. Global Service Map — Bangladesh HQ & International Delivery */}
      <GlobalServiceMap surface="subtle" />

      {/* 5. Company Interior & Workspace Showcase */}
      <WorkspaceShowcase />

      {/* 6. Developer Work Showcase — How We Work */}
      <DeveloperWorkShowcase />

      {/* 7. Portfolio & Case Studies — What We Deliver */}
      <RecentProjects />

      {/* 8. Team & Leadership Showcase — Our People */}
      <Leadership />

      {/* 9. Client Visits & Business Relationships */}
      <ClientRelationships />

      {/* 10. Client Testimonials & Trust */}
      <ClientSuccessStories />

      {/* 11. Technology Stack */}
      <WeWorkWith />

      {/* 12. Company Culture & Behind the Scenes */}
      <CultureGallery />

      <FloatingCTA />
    </main>
  );
}
