"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { EDITORIAL_EASE, Reveal } from "@/components/Motion/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

const WorkspaceShowcase = () => {
  const sectionRef = useRef(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const interiorSpaces = [
    {
      src: "/images/office/client-lounge.jpg",
      alt: "Sunlit client lounge and seating area inside QuisitiveTech office",
      caption: "Client Lounge & Welcome Area",
      colSpan: "lg:col-span-7",
      aspect: "aspect-[16/10]",
    },
    {
      src: "/images/office/meeting-room.jpg",
      alt: "Wood-paneled client consultation and presentation room at QuisitiveTech",
      caption: "Consultation & Presentation Room",
      colSpan: "lg:col-span-5",
      aspect: "aspect-[4/3] lg:aspect-auto lg:h-full",
    },
    {
      src: "/images/office/reception-lounge.jpg",
      alt: "QuisitiveTech office reception and guest waiting lounge",
      caption: "Office Reception Lounge",
      colSpan: "lg:col-span-5",
      aspect: "aspect-[4/3] lg:aspect-auto lg:h-full",
    },
    {
      src: "/images/office/engineering-floor.jpg",
      alt: "QuisitiveTech engineering and creative team working at studio desks",
      caption: "Engineering & Creative Floor",
      colSpan: "lg:col-span-7",
      aspect: "aspect-[16/10]",
    },
  ];

  const deskMoments = [
    {
      src: "/images/office/team-workstations.jpg",
      alt: "Developers collaborating side by side at QuisitiveTech workstations",
      caption: "Engineering Desks",
    },
    {
      src: "/images/office/software-engineering.jpg",
      alt: "Software engineer writing code at a QuisitiveTech laptop workstation",
      caption: "Software Development",
    },
    {
      src: "/images/office/active-coding.jpg",
      alt: "Full-stack developer coding inside the QuisitiveTech office",
      caption: "Full-Stack Coding",
    },
    {
      src: "/images/office/creative-design.jpg",
      alt: "Creative specialist working on 3D modeling and design at QuisitiveTech",
      caption: "3D & Visual Design",
    },
    {
      src: "/images/office/dev-station.jpg",
      alt: "Dedicated developer monitor and coding setup inside QuisitiveTech studio",
      caption: "Production Studio",
    },
  ];

  const allPhotos = [...interiorSpaces, ...deskMoments];
  const activePhoto = lightboxIndex !== null ? allPhotos[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev + 1) % allPhotos.length);
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) => (prev - 1 + allPhotos.length) % allPhotos.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, allPhotos.length]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".workspace-frame").forEach((frame, idx) => {
        const img = frame.querySelector("img");

        gsap.fromTo(
          frame,
          { clipPath: "inset(6% 0% 0% 0%)", opacity: 0 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 0.85,
            delay: (idx % 2) * 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: frame,
              start: "top 86%",
              once: true,
            },
          }
        );

        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -4, scale: 1.08 },
            {
              yPercent: 4,
              scale: 1.08,
              ease: "none",
              scrollTrigger: {
                trigger: frame,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            }
          );
        }
      });

      gsap.fromTo(
        ".workspace-desk-card",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".workspace-desk-grid",
            start: "top 86%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-padding bg-[#f8fafc] dark:bg-[#0c1222] border-b border-slate-200/80 dark:border-slate-800/80"
    >
      {/* Interactive Lightbox Viewer */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
              className="relative w-full max-w-4xl bg-slate-950 border border-slate-800 rounded-lg overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative bg-black flex items-center justify-center max-h-[78vh]">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  className="max-h-[78vh] w-auto max-w-full object-contain"
                />

                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (prev) => (prev - 1 + allPhotos.length) % allPhotos.length
                    )
                  }
                  aria-label="Previous office photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-md bg-slate-900/90 border border-slate-700 text-white flex items-center justify-center hover:bg-slate-800 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) => (prev + 1) % allPhotos.length)
                  }
                  aria-label="Next office photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-md bg-slate-900/90 border border-slate-700 text-white flex items-center justify-center hover:bg-slate-800 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close photo viewer"
                  className="absolute top-3 right-3 w-9 h-9 rounded-md bg-slate-900/90 border border-slate-700 text-white flex items-center justify-center hover:bg-slate-800 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="px-5 py-3.5 flex items-center justify-between gap-4 border-t border-slate-800 text-xs text-slate-300">
                <span className="font-medium">{activePhoto.caption}</span>
                <span className="font-mono text-slate-500">
                  {lightboxIndex + 1} / {allPhotos.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container-editorial">
        {/* Editorial Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="eyebrow mb-2">Inside QuisitiveTech</p>
            <h2 className="heading-section text-slate-950 dark:text-white">
              Our real office and engineering floor.
            </h2>
          </div>

          <Link href="/contact" className="link-editorial text-sm shrink-0 group">
            <span>Visit our office</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </Reveal>

        {/* Top 4 Landscape Office Interior Photos */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 mb-8">
          {interiorSpaces.map((item, idx) => (
            <figure
              key={item.src}
              className={`${item.colSpan} flex flex-col group`}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`View ${item.caption}`}
                className={`workspace-frame relative ${item.aspect} w-full overflow-hidden rounded-lg bg-slate-200 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-800 text-left focus:outline-none`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center will-change-transform"
                />
                <span className="absolute bottom-3 right-3 w-8 h-8 rounded-md bg-slate-950/65 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 backdrop-blur-sm">
                  <Expand className="w-3.5 h-3.5" />
                </span>
              </button>
              <figcaption className="pt-2.5 text-xs font-medium text-slate-600 dark:text-slate-400">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Bottom 5 Portrait Team-at-Work Photos */}
        <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800/80">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Team in Action · Studio Workstations
            </span>
          </div>

          <div className="workspace-desk-grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-5">
            {deskMoments.map((item, idx) => (
              <figure key={item.src} className="workspace-desk-card group">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(interiorSpaces.length + idx)}
                  aria-label={`View ${item.caption}`}
                  className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-slate-200 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-800 block text-left focus:outline-none"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-md bg-slate-950/65 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 backdrop-blur-sm">
                    <Expand className="w-3 h-3" />
                  </span>
                </button>
                <figcaption className="pt-2 text-xs font-medium text-slate-600 dark:text-slate-400">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkspaceShowcase;
