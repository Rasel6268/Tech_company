"use client";
import React, { useState } from "react";
import Link from "next/link";
import { FaLinkedin, FaTwitter, FaGithub, FaEnvelope } from "react-icons/fa";
import { ArrowRight } from "lucide-react";

const TeamPage = () => {
  const [activeDepartment, setActiveDepartment] = useState("All");

  const leadershipTeam = [
    {
      id: 1,
      name: "Md Jafor Ahmed",
      role: "CEO & Founder",
      image:
        "https://ik.imagekit.io/Soclav/Founder.png",
      bio: "",
      expertise: ["Strategy", "Leadership"],
      social: {
        linkedin: "https://linkedin.com",
        twitter: "https://twitter.com",
        email: "alex@quisitivetech.com",
      },
    },
    {
      id: 2,
      name: "Adnan Chowdhury",
      role: "Chief Technology Officer",
      image:
        "https://ik.imagekit.io/Soclav/654464546_1798021641159774_9104040601895256946_n.jpg",
      bio: "Systems architect with 12+ years building distributed cloud platforms and secure production infrastructure.",
      expertise: ["Cloud Architecture", "DevOps", "Security"],
      social: {
        linkedin: "https://linkedin.com",
        github: "https://github.com",
        email: "sarah@quisitivetech.com",
      },
    },
    {
      id: 3,
      name: "Abdur Rahman",
      role: "Manager, Tech & Operations",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=85",
      bio: "Leads engineering standards, delivery velocity, and multi-disciplinary product squads.",
      expertise: ["System Design", "Team Leadership", "Agile"],
      social: {
        linkedin: "https://linkedin.com",
        github: "https://github.com",
        email: "michael@quisitivetech.com",
      },
    },
  ];

  const teamMembers = [
    {
      id: 4,
      name: "Rasel Hossine",
      role: "Senior Full-Stack Developer",
      department: "Development",
      image:
        "https://ik.imagekit.io/Soclav/team%20member-4.jpg",
      bio: "Architects full-stack web platforms and microservices in React, Node.js, and TypeScript.",
      expertise: ["React", "Node.js", "AWS", "TypeScript"],
      social: { linkedin: "https://linkedin.com", github: "https://github.com" },
    },
    {
      id: 5,
      name: "Emma Wilson",
      role: "Frontend Lead",
      department: "Development",
      image:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&w=800&q=85",
      bio: "Focuses on accessible component architecture, performance budgets, and modern Next.js applications.",
      expertise: ["React", "Next.js", "Design Systems"],
      social: { linkedin: "https://linkedin.com", github: "https://github.com" },
    },
    {
      id: 6,
      name: "James Patel",
      role: "Backend Engineer",
      department: "Development",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=85",
      bio: "Specializes in high-throughput APIs, relational data modeling, and background processing pipelines.",
      expertise: ["Python", "Django", "PostgreSQL", "Redis"],
      social: { linkedin: "https://linkedin.com", github: "https://github.com" },
    },
    {
      id: 7,
      name: "Lisa Zhang",
      role: "Mobile Developer",
      department: "Development",
      image:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=85",
      bio: "Engineers cross-platform and native iOS/Android applications with offline-first synchronization.",
      expertise: ["React Native", "Swift", "Android", "Firebase"],
      social: { linkedin: "https://linkedin.com", github: "https://github.com" },
    },
    {
      id: 8,
      name: "Ryan Carter",
      role: "DevOps Engineer",
      department: "Development",
      image:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=85",
      bio: "Maintains container infrastructure, zero-downtime CI/CD pipelines, and cloud security posture.",
      expertise: ["Kubernetes", "Docker", "CI/CD", "AWS"],
      social: { linkedin: "https://linkedin.com", github: "https://github.com" },
    },
    {
      id: 9,
      name: "Sophia Lee",
      role: "Lead UI/UX Designer",
      department: "Design",
      image:
        "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=85",
      bio: "Crafts clear information architecture, enterprise design systems, and research-backed interfaces.",
      expertise: ["Figma", "User Research", "Design Systems"],
      social: { linkedin: "https://linkedin.com", twitter: "https://twitter.com" },
    },
    {
      id: 10,
      name: "Carlos Mendez",
      role: "Product Designer",
      department: "Design",
      image:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=85",
      bio: "Bridges product strategy and visual execution through interactive prototyping and user testing.",
      expertise: ["Product Strategy", "UX Design", "Prototyping"],
      social: { linkedin: "https://linkedin.com", twitter: "https://twitter.com" },
    },
    {
      id: 11,
      name: "Maisha Fahmida Islam",
      role: "Client Relations & Team Lead",
      department: "Quality Assurance",
      image:
        "https://ik.imagekit.io/Soclav/935564201_1555501589933519_8978579008818623774_n.jpg",
      bio: "Leads automated end-to-end testing, load verification, and release readiness across client teams.",
      expertise: ["Automated Testing", "Performance QA", "Security"],
      social: { linkedin: "https://linkedin.com" },
    },
  ];

  const departments = ["All", "Development", "Design", "Quality Assurance"];

  const filteredMembers =
    activeDepartment === "All"
      ? teamMembers
      : teamMembers.filter((m) => m.department === activeDepartment);

  return (
    <main className="bg-white dark:bg-[#090e1a] min-h-screen pt-32 md:pt-36">
      {/* Header */}
      <div className="container-editorial pb-14 border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-3xl">
          <p className="eyebrow mb-4">Our People</p>
          <h1 className="heading-page text-slate-950 dark:text-white mb-5">
            The engineers, designers, and leaders behind QuisitiveTech.
          </h1>
          <p className="body-lead text-slate-600 dark:text-slate-400">
            Every client engagement is staffed by senior practitioners who take direct ownership of architecture, design quality, and production reliability.
          </p>
        </div>
      </div>

      {/* Executive Leadership */}
      <section className="section-padding bg-[#f8fafc] dark:bg-[#0c1222] border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="container-editorial">
          <div className="max-w-2xl mb-12">
            <p className="eyebrow mb-2">Leadership</p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-950 dark:text-white tracking-tight">
              Executive &amp; Technical Direction
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {leadershipTeam.map((leader) => (
              <article key={leader.id} className="group flex flex-col">
                <div className="aspect-[4/5] w-full overflow-hidden rounded-lg bg-slate-200 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-800 mb-5">
                  <img
                    src={leader.image}
                    alt={`${leader.name} — ${leader.role}`}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="text-xl font-semibold text-slate-950 dark:text-white">
                    {leader.name}
                  </h3>
                  <div className="flex items-center gap-2.5 pt-1 text-slate-400">
                    {leader.social.linkedin && (
                      <a
                        href={leader.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${leader.name} LinkedIn`}
                        className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                      >
                        <FaLinkedin className="w-4 h-4" />
                      </a>
                    )}
                    {leader.social.github && (
                      <a
                        href={leader.social.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${leader.name} GitHub`}
                        className="hover:text-slate-900 dark:hover:text-white transition-colors"
                      >
                        <FaGithub className="w-4 h-4" />
                      </a>
                    )}
                    {leader.social.twitter && (
                      <a
                        href={leader.social.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${leader.name} Twitter`}
                        className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                      >
                        <FaTwitter className="w-4 h-4" />
                      </a>
                    )}
                    {leader.social.email && (
                      <a
                        href={`mailto:${leader.social.email}`}
                        aria-label={`Email ${leader.name}`}
                        className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                      >
                        <FaEnvelope className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-xs font-medium uppercase tracking-[0.08em] text-blue-700 dark:text-blue-400 mb-3">
                  {leader.role}
                </p>

                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4 flex-1">
                  {leader.bio}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-200 dark:border-slate-800">
                  {leader.expertise.map((skill) => (
                    <span
                      key={skill}
                      className="text-[11px] font-mono text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 px-2 py-0.5 rounded-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering, Design & QA Directory */}
      <section className="section-padding bg-white dark:bg-[#090e1a] border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="container-editorial">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="eyebrow mb-2">Delivery Teams</p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-slate-950 dark:text-white tracking-tight">
                Engineering, Design &amp; Quality Assurance
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {departments.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setActiveDepartment(dept)}
                  className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors border ${activeDepartment === dept
                    ? "bg-slate-950 dark:bg-blue-600 text-white border-slate-950 dark:border-blue-600"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-slate-400"
                    }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredMembers.map((member) => (
              <article key={member.id} className="group flex flex-col">
                <div className="aspect-[4/5] w-full overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 mb-4">
                  <img
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="text-base font-semibold text-slate-950 dark:text-white">
                    {member.name}
                  </h3>
                  <div className="flex items-center gap-2 pt-0.5 text-slate-400">
                    {member.social.linkedin && (
                      <a
                        href={member.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} LinkedIn`}
                        className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                      >
                        <FaLinkedin className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {member.social.github && (
                      <a
                        href={member.social.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} GitHub`}
                        className="hover:text-slate-900 dark:hover:text-white transition-colors"
                      >
                        <FaGithub className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {member.social.twitter && (
                      <a
                        href={member.social.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} Twitter`}
                        className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                      >
                        <FaTwitter className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-xs text-blue-700 dark:text-blue-400 font-medium mb-2.5">
                  {member.role}
                </p>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4 flex-1">
                  {member.bio}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-100 dark:border-slate-800">
                  {member.expertise.map((skill) => (
                    <span
                      key={skill}
                      className="text-[11px] font-mono text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-900 px-2 py-0.5 rounded-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Careers CTA */}
      <section className="section-padding bg-[#f8fafc] dark:bg-[#0c1222]">
        <div className="container-editorial flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-950 dark:text-white tracking-tight mb-2">
              Interested in joining our engineering studio?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              We hire thoughtful engineers, designers, and technical leads who care deeply about their craft.
            </p>
          </div>
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-slate-950 dark:bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md transition-colors shrink-0"
          >
            <span>View Open Positions</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default TeamPage;
