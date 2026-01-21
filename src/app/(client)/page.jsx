import ClientSuccessStories from "@/components/ClientSuccessStories";
import HeroSection from "@/components/HeroSection";
import RecentProjects from "@/components/RecentProjects";
import WhoWeAre from "@/components/WhoWeAre";


export default function Home() {
  return (
    <div className="font-sans">
      <HeroSection />
     <ClientSuccessStories/>
     <RecentProjects/>
     <WhoWeAre/>
    </div>
  )
    
}
