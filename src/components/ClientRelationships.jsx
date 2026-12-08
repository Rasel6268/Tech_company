"use client";
import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { Reveal, AnimatedCounter } from "@/components/Motion/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

const ClientRelationships = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const featuredImg = sectionRef.current?.querySelector(".client-featured-img");
      if (featuredImg) {
        gsap.fromTo(
          featuredImg,
          { yPercent: -4, scale: 1.08 },
          {
            yPercent: 4,
            scale: 1.08,
            ease: "none",
            scrollTrigger: {
              trigger: ".client-featured-frame",
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      }

      gsap.fromTo(
        ".client-support-card",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".client-support-grid",
            start: "top 84%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const visitHighlights = [
    {
      src: "/images/client-visit/live-website-walkthrough.jpg",
      alt: "Developer walking our client through live website updates during an office visit",
      caption: "Live walkthrough & instant feedback",
      position: "object-[center_25%]",
    },
    {
      src: "/images/client-visit/mobile-progress-check.jpg",
      alt: "Client inspecting website progress on mobile beside our developer in the office",
      caption: "Hands-on mobile & desktop build check",
      position: "object-[center_25%]",
    },
    {
      src: "/images/client-visit/client-studio-visit.jpg",
      alt: "Client and developer together in our office during a website progress visit",
      caption: "In-office milestone visit",
      position: "object-[center_18%]",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="section-padding bg-[#f8fafc] dark:bg-[#0c1222] border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="container-editorial">
        {/* Top Row: Editorial Narrative + Featured Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-6 lg:mb-8">
          {/* Editorial Text */}
          <Reveal className="lg:col-span-5 lg:pr-4">
            <p className="eyebrow mb-2.5">Client Visits</p>
            <h2 className="heading-section text-slate-950 dark:text-white mb-4">
              Face-to-face alignment and lasting trust.
            </h2>
            <p className="body-copy text-slate-600 dark:text-slate-400 mb-6">
              Clients visit our office directly to see live website progress with our engineers and refine milestones in real time.
            </p>

            <dl className="grid grid-cols-2 gap-6 py-5 border-y border-slate-200 dark:border-slate-800 mb-6">
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">
                  Average Partnership
                </dt>
                <dd className="text-xl font-semibold text-slate-950 dark:text-white mt-0.5">
                  <AnimatedCounter value="3.5+" /> Years
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">
                  Client Regions
                </dt>
                <dd className="text-xl font-semibold text-slate-950 dark:text-white mt-0.5">
                  US · EU · APAC
                </dd>
              </div>
            </dl>

            <Link href="/contact" className="link-editorial text-sm group">
              <span>Book an office visit</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </Reveal>

          {/* Featured Landscape Office Visit Image with GSAP Scrubbed Parallax */}
          <div className="lg:col-span-7 group">
            <figure>
              <div className="client-featured-frame aspect-[4/3] w-full overflow-hidden rounded-lg bg-slate-200 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-800">
                <img
                  src="/images/client-visit/office-progress-review.jpg"
                  alt="Client visiting our office to review live website progress with our developer"
                  loading="lazy"
                  decoding="async"
                  className="client-featured-img w-full h-full object-cover object-center will-change-transform"
                />
              </div>
              <figcaption className="pt-2.5 text-xs font-medium text-slate-600 dark:text-slate-400">
                Client reviewing live website progress in our office
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Bottom Row: Three Portrait Client Visit Photographs */}
        <div className="client-support-grid grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {visitHighlights.map((photo) => (
            <figure key={photo.src} className="client-support-card group">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-lg bg-slate-200 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-800">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className={`w-full h-full object-cover ${photo.position} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                />
              </div>
              <figcaption className="pt-2.5 text-xs font-medium text-slate-600 dark:text-slate-400">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientRelationships;
