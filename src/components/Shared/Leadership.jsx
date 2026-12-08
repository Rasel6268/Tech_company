"use client";
import React from "react";
import Link from "next/link";
import { FaLinkedin, FaTwitter } from "react-icons/fa";
import { ArrowRight } from "lucide-react";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
  ImageReveal,
} from "@/components/Motion/MotionPrimitives";

const Leadership = () => {
  const leaders = [
    {
      name: "Alex Morgan",
      position: "CEO",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=85",
      bio: "20+ years scaling enterprise platforms and cloud architecture.",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
    },
    {
      name: "Sarah Chen",
      position: "CTO",
      image:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=85",
      bio: "Distributed systems architect specializing in cloud & AI.",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
    },
    {
      name: "Michael Rodriguez",
      position: "VP of Engineering",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=85",
      bio: "Leads engineering standards, DevOps, and API reliability.",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
    },
    {
      name: "Priya Sharma",
      position: "Head of Design",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=85",
      bio: "12+ years crafting design systems and accessible web UX.",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
    },
  ];

  return (
    <section className="section-padding bg-white dark:bg-[#090e1a] border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="container-editorial">
        {/* Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="eyebrow mb-2">Our People</p>
            <h2 className="heading-section text-slate-950 dark:text-white">
              Led by senior practitioners.
            </h2>
          </div>

          <Link href="/team" className="link-editorial text-sm shrink-0 group">
            <span>Meet the team</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </Reveal>

        {/* Staggered Portraits Grid */}
        <StaggerGroup
          stagger={0.09}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7"
        >
          {leaders.map((leader, idx) => (
            <StaggerItem key={leader.name} className="group flex flex-col">
              <ImageReveal
                src={leader.image}
                alt={`${leader.name}, ${leader.position} at QuisitiveTech`}
                className="aspect-[4/5] w-full rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 mb-4"
                imgClassName="object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                delay={idx * 0.06}
              />

              <div className="flex items-start justify-between gap-2 mb-0.5">
                <h3 className="text-lg font-semibold text-slate-950 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors duration-200">
                  {leader.name}
                </h3>
                <div className="flex items-center gap-2 pt-1 opacity-70 group-hover:opacity-100 transition-opacity duration-200">
                  <a
                    href={leader.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${leader.name} on LinkedIn`}
                    className="text-slate-400 hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                  >
                    <FaLinkedin className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={leader.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${leader.name} on Twitter`}
                    className="text-slate-400 hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                  >
                    <FaTwitter className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <p className="text-xs font-medium uppercase tracking-[0.08em] text-blue-700 dark:text-blue-400 mb-2">
                {leader.position}
              </p>

              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {leader.bio}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
};

export default Leadership;
