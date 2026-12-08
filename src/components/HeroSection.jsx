"use client";
import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Choreographed initial entrance timeline
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        bgRef.current,
        { scale: 1.1, opacity: 0.75 },
        { scale: 1.03, opacity: 1, duration: 1.25 }
      )
        .fromTo(
          ".hero-stagger",
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.12 },
          "-=0.85"
        );

      // Scrubbed ScrollTrigger parallax synced with Lenis
      gsap.to(bgRef.current, {
        yPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[82vh] lg:min-h-[88vh] flex items-center overflow-hidden bg-[#0b132b] pt-24 pb-16"
    >
      {/* Full-Bleed Background Photograph (Replaceable with official company photography) */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0 will-change-transform"
        aria-hidden="true"
      >
        <img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2000&q=85"
          alt=""
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b132b]/90 via-[#0b132b]/72 to-[#0b132b]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b132b]/65 via-transparent to-[#0b132b]/30" />
      </div>

      {/* Clean Foreground Content */}
      <div className="relative z-10 container-editorial">
        <div className="max-w-2xl">
          <h1 className="hero-stagger heading-hero text-white mb-5">
            Reliable software engineered for ambitious teams.
          </h1>

          <p className="hero-stagger body-lead text-slate-200 max-w-lg mb-8">
            Web platforms, mobile apps, and applied AI built by senior engineers.
          </p>

          <div className="hero-stagger flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white text-sm sm:text-[15px] font-medium rounded-md transition-all duration-200 active:scale-[0.985] group"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/case-studies"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-sm text-sm sm:text-[15px] font-medium rounded-md transition-all duration-200 active:scale-[0.985] group"
            >
              <span>Case Studies</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
