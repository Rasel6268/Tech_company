import ClientSuccessStories from "@/components/ClientSuccessStories";
import HeroSection from "@/components/HeroSection";
import RecentProjects from "@/components/RecentProjects";
import WeWorkWith from "@/components/WeWorkWith";
import WhoWeAre from "@/components/WhoWeAre";


export default function Home() {
  return (
    <div className="font-sans">
      <HeroSection />
     <ClientSuccessStories/>
     <RecentProjects/>
     <WhoWeAre/>
     <WeWorkWith/>
    </div>
  )
    
}
