import HeroSection from "@/components/HeroSection";
import ServicesGrid from "@/components/ServicesGrid";
import WeWorkWith from "@/components/WeWorkWith";
import RecentProjects from "@/components/RecentProjects";
import ProjectEstimator from "@/components/ProjectEstimator";
import WhoWeAre from "@/components/WhoWeAre";
import ClientSuccessStories from "@/components/ClientSuccessStories";
import FloatingCTA from "@/components/Shared/FloatingCTA";

export default function Home() {
  return (
    <main className="font-sans bg-slate-50 dark:bg-gray-950 text-slate-900 dark:text-white min-h-screen transition-colors duration-300">
      <HeroSection />
      <ServicesGrid />
      <WeWorkWith />
      <RecentProjects />
      <ProjectEstimator />
      <WhoWeAre />
      <ClientSuccessStories />
      <FloatingCTA />
    </main>
  );
}
