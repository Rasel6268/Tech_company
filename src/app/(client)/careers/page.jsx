import React from "react";
import CTA from "@/components/Shared/CTA";
import { Briefcase, Zap, Globe, Heart, ShieldCheck, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Careers & Team Openings | QuisitiveTech",
  description: "Join QuisitiveTech's global engineering team. Explore open roles in full-stack engineering, AI development, and UI/UX design.",
};

export default function CareersPage() {
  const openRoles = [
    {
      title: "Senior Full-Stack Engineer (Next.js / Node.js)",
      department: "Engineering",
      location: "Remote / San Francisco",
      type: "Full-Time",
    },
    {
      title: "AI & Machine Learning Solutions Engineer",
      department: "AI Research",
      location: "Remote",
      type: "Full-Time",
    },
    {
      title: "Lead UI/UX Product Designer",
      department: "Design",
      location: "Remote / London",
      type: "Full-Time",
    },
    {
      title: "DevOps & Cloud Security Architect",
      department: "Infrastructure",
      location: "Remote",
      type: "Full-Time",
    },
  ];

  return (
    <div className="bg-gray-950 min-h-screen text-white pt-24 pb-20">
      <div className="w-11/12 max-w-7xl mx-auto px-4">
        {/* Banner */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-4">
            <Briefcase className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-400 font-semibold tracking-wider text-xs uppercase">
              Join QuisitiveTech
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6">
            Build the Future of <span className="text-gradient">Software Engineering</span>
          </h1>
          <p className="text-gray-400 text-base sm:text-lg">
            We are looking for passionate developers, architects, and designers driven by technical craftsmanship.
          </p>
        </div>

        {/* Perks Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {[
            { icon: <Globe className="w-6 h-6 text-cyan-400" />, title: "100% Remote First", desc: "Work from anywhere with flexible global schedules." },
            { icon: <Zap className="w-6 h-6 text-yellow-400" />, title: "Cutting-Edge Tech", desc: "Build with React 19, Next.js, LLMs, and Kubernetes." },
            { icon: <Heart className="w-6 h-6 text-pink-400" />, title: "Health & Wellness", desc: "Comprehensive health coverage and learning stipend." },
            { icon: <ShieldCheck className="w-6 h-6 text-emerald-400" />, title: "Competitive Pay", desc: "Top 10% market salaries and equity opportunities." },
          ].map((perk, idx) => (
            <div key={idx} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 backdrop-blur-md">
              <div className="mb-4">{perk.icon}</div>
              <h3 className="text-lg font-bold text-white mb-2">{perk.title}</h3>
              <p className="text-gray-400 text-xs leading-relaxed">{perk.desc}</p>
            </div>
          ))}
        </div>

        {/* Open Positions List */}
        <div className="space-y-4 mb-20">
          <h2 className="text-2xl font-bold text-white mb-6">Open Engineering Positions</h2>
          {openRoles.map((role, idx) => (
            <div key={idx} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-cyan-500/40 transition-all">
              <div>
                <h3 className="text-lg font-bold text-white mb-1">{role.title}</h3>
                <div className="flex flex-wrap gap-2 text-xs text-gray-400">
                  <span className="text-cyan-400 font-semibold">{role.department}</span>
                  <span>•</span>
                  <span>{role.location}</span>
                  <span>•</span>
                  <span>{role.type}</span>
                </div>
              </div>

              <a
                href="mailto:careers@quisitivetech.com"
                className="px-5 py-2.5 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500 hover:text-white font-semibold text-xs rounded-xl transition-all flex items-center justify-center space-x-2 shrink-0"
              >
                <span>Apply Now</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>

        <CTA
          title="Don't See Your Exact Role?"
          description="Send your resume and GitHub profile to careers@quisitivetech.com — we're always seeking extraordinary talent."
          buttonText="Send Open Application"
          buttonLink="mailto:careers@quisitivetech.com"
        />
      </div>
    </div>
  );
}
