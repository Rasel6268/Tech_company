import { Target, Eye, Users, ShieldCheck } from "lucide-react";
import AboutHero from "@/components/AboutHero";
import Stats from "@/components/Stats";
import Leadership from "@/components/Shared/Leadership";
import WorkspaceShowcase from "@/components/WorkspaceShowcase";
import GlobalServiceMap from "@/components/GlobalServiceMap";
import CTA from "@/components/Shared/CTA";
import SectionTitle from "@/components/SectionTitle";

export const metadata = {
  title: "About Us | QuisitiveTech",
  description:
    "Learn about QuisitiveTech's engineering philosophy, leadership team, studio environment, and commitment to client success.",
};

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: "Engineering Rigor",
      description:
        "We write clean, tested, maintainable software designed to outlast short-term trends.",
    },
    {
      icon: Eye,
      title: "Radical Transparency",
      description:
        "Clear estimates, open repositories, and direct access to the engineers building your product.",
    },
    {
      icon: Users,
      title: "True Partnership",
      description:
        "We align with your business outcomes and work alongside your internal stakeholders.",
    },
    {
      icon: ShieldCheck,
      title: "Long-Term Reliability",
      description:
        "Security, observability, and operational stability are built in from day one.",
    },
  ];

  return (
    <main className="bg-white dark:bg-[#090e1a] min-h-screen">
      <AboutHero />

      <section className="section-padding bg-[#f8fafc] dark:bg-[#0c1222] border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="container-editorial space-y-16">
          {/* Mission & Vision */}
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 rounded-lg p-8">
              <p className="eyebrow mb-3">Our Mission</p>
              <h2 className="text-2xl font-semibold text-slate-950 dark:text-white mb-4">
                Deliver software that creates measurable operational advantage.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                To empower organizations with resilient, thoughtfully architected technology solutions that accelerate growth, simplify complex operations, and stand the test of scale.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 rounded-lg p-8">
              <p className="eyebrow mb-3">Our Vision</p>
              <h2 className="text-2xl font-semibold text-slate-950 dark:text-white mb-4">
                Set the benchmark for dependable software engineering studios.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                To be the long-term digital engineering partner of choice for global companies—recognized for technical depth, calm execution, and enduring client relationships.
              </p>
            </div>
          </div>

          <Stats />

          {/* Core Values */}
          <div>
            <SectionTitle title="Our Core Principles" subtitle="How We Operate" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value) => {
                const Icon = value.icon;
                return (
                  <div
                    key={value.title}
                    className="bg-white dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 rounded-lg p-6"
                  >
                    <div className="w-10 h-10 rounded-md bg-slate-100 dark:bg-slate-800 text-blue-700 dark:text-blue-400 flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-semibold text-slate-950 dark:text-white mb-2">
                      {value.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <GlobalServiceMap surface="white" />
      <WorkspaceShowcase />
      <Leadership />

      <section className="section-padding bg-white dark:bg-[#090e1a]">
        <div className="container-editorial">
          <CTA
            title="Looking for a dependable engineering partner?"
            description="Let's discuss your technical roadmap and how QuisitiveTech can help bring your next platform to production."
            buttonText="Start a Project"
            buttonLink="/contact"
          />
        </div>
      </section>
    </main>
  );
}
