import { Target, Eye, Users, Heart } from "lucide-react";
import AboutHero from "@/components/AboutHero";
import Stats from "@/components/Stats";
import Leadership from "@/components/Shared/Leadership";
import CTA from "@/components/Shared/CTA";
import SectionTitle from "@/components/SectionTitle";

export default function AboutPage() {
  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Innovation",
      description: "Continuously exploring new technologies and approaches",
      color: "text-primary-500",
      bg: "bg-primary-50 dark:bg-primary-900/20",
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: "Excellence",
      description: "Committed to delivering the highest quality in every project",
      color: "text-accent-cyan",
      bg: "bg-cyan-50 dark:bg-cyan-900/20",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Collaboration",
      description: "Working closely with clients as partners",
      color: "text-accent-purple",
      bg: "bg-purple-50 dark:bg-purple-900/20",
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Passion",
      description: "Driven by love for technology and problem-solving",
      color: "text-accent-pink",
      bg: "bg-pink-50 dark:bg-pink-900/20",
    },
  ];

  return (
    <div>
      <AboutHero />
      
      <div className="py-20">
        <div className="w-11/12 mx-auto">
          {/* Mission & Vision */}
          <div className="grid lg:grid-cols-2 gap-12 mb-20">
            <div className="bg-linear-to-br from-primary-50 to-white dark:from-primary-900/10 dark:to-secondary-900 rounded-2xl p-8">
              <div className="w-12 h-12 rounded-lg bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 flex items-center justify-center mb-6">
                <Target className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Our Mission</h2>
              <p className="text-gray-600 dark:text-gray-300">
                To empower businesses with innovative technology solutions that drive growth, 
                enhance efficiency, and create sustainable competitive advantages in the digital age.
              </p>
            </div>
            
            <div className="bg-linear-to-br from-accent-cyan/10 to-white dark:from-cyan-900/10 dark:to-secondary-900 rounded-2xl p-8">
              <div className="w-12 h-12 rounded-lg bg-cyan-100 dark:bg-cyan-900/30 text-accent-cyan flex items-center justify-center mb-6">
                <Eye className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Our Vision</h2>
              <p className="text-gray-600 dark:text-gray-300">
                To be the leading digital transformation partner for businesses worldwide, 
                recognized for our technical excellence, innovation, and commitment to client success.
              </p>
            </div>
          </div>

          <Stats />

          {/* Values */}
          <div className="mt-20">
            <SectionTitle
              title="Our Core Values"
              subtitle="What Drives Us"
              centered
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <div 
                  key={index} 
                  className={`${value.bg} rounded-xl p-6 text-center hover:transform hover:-translate-y-2 transition-all duration-300`}
                >
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-full ${value.bg} ${value.color} mb-4`}>
                    {value.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">{value.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Leadership />
      
      <div className="py-20">
        <div className="w-11/12 mx-auto">
          <CTA
            title="Join Us in Transforming Businesses"
            description="Let's work together to turn your vision into reality with cutting-edge technology solutions."
            buttonText="Start a Project"
          />
        </div>
      </div>
    </div>
  );
}