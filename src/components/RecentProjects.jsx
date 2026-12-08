"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  X,
  Check,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  EDITORIAL_EASE,
  Reveal,
  StaggerGroup,
  StaggerItem,
  ImageReveal,
} from "@/components/Motion/MotionPrimitives";
import { CLIENT_PROJECTS, PROJECT_CATEGORIES } from "@/data/projects";

const RecentProjects = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const openProject = (project, initialIdx = 0) => {
    setSelectedProject(project);
    setActiveImageIdx(initialIdx);
  };

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  const filteredProjects =
    activeCategory === "All"
      ? CLIENT_PROJECTS
      : CLIENT_PROJECTS.filter((p) => p.category === activeCategory);

  const featuredProject = filteredProjects[0];
  const remainingProjects = filteredProjects.slice(1);

  const modalGallery = selectedProject?.gallery?.length
    ? selectedProject.gallery
    : selectedProject
    ? [{ src: selectedProject.thumbnail, label: selectedProject.title }]
    : [];

  const currentModalShot = modalGallery[activeImageIdx] || modalGallery[0];

  return (
    <section className="section-padding bg-[#f8fafc] dark:bg-[#0c1222] border-b border-slate-200/80 dark:border-slate-800/80">
      {/* Animated Case Study Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              className="relative w-full max-w-4xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Primary Screenshot / Gallery Viewer */}
              <div className="relative bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
                <div
                  className={`relative w-full overflow-hidden ${
                    selectedProject.isScreenshot
                      ? "aspect-[16/8.2] bg-slate-100 dark:bg-slate-950"
                      : "aspect-[16/9]"
                  }`}
                >
                  {currentModalShot && (
                    <img
                      src={currentModalShot.src}
                      alt={`${selectedProject.title} — ${currentModalShot.label}`}
                      className={`w-full h-full ${
                        selectedProject.isScreenshot
                          ? "object-contain"
                          : "object-cover"
                      }`}
                    />
                  )}

                  {modalGallery.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveImageIdx(
                            (prev) => (prev - 1 + modalGallery.length) % modalGallery.length
                          )
                        }
                        aria-label="Previous screenshot"
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-md bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-800 dark:text-slate-200 hover:text-blue-700 shadow-sm transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveImageIdx((prev) => (prev + 1) % modalGallery.length)
                        }
                        aria-label="Next screenshot"
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-md bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-800 dark:text-slate-200 hover:text-blue-700 shadow-sm transition-colors"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close case study"
                    className="absolute top-3 right-3 w-8 h-8 rounded-md bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-800 dark:text-slate-200 hover:text-blue-700 shadow-sm transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Screenshot Switcher Bar */}
                {modalGallery.length > 1 && (
                  <div className="px-5 py-3 flex flex-wrap items-center justify-between gap-3 bg-slate-50/90 dark:bg-slate-900/90 border-t border-slate-200/80 dark:border-slate-800">
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                      {currentModalShot?.label} ({activeImageIdx + 1}/{modalGallery.length})
                    </span>
                    <div className="flex items-center gap-2">
                      {modalGallery.map((shot, idx) => (
                        <button
                          key={shot.src}
                          type="button"
                          onClick={() => setActiveImageIdx(idx)}
                          className={`relative w-16 h-9 rounded overflow-hidden border transition-all ${
                            idx === activeImageIdx
                              ? "border-blue-600 ring-2 ring-blue-600/25"
                              : "border-slate-300 dark:border-slate-700 opacity-70 hover:opacity-100"
                          }`}
                          aria-label={`View ${shot.label}`}
                        >
                          <img
                            src={shot.src}
                            alt={shot.label}
                            className="w-full h-full object-cover object-top"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="p-6 sm:p-7 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-blue-700 dark:text-blue-400 mb-2">
                      <span>{selectedProject.category}</span>
                      <span className="text-slate-300 dark:text-slate-700">/</span>
                      <span className="text-slate-500 dark:text-slate-400">
                        {selectedProject.client}
                      </span>
                      {selectedProject.delivered && (
                        <span className="px-2 py-0.5 rounded-full text-[11px] font-sans font-medium bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/25">
                          Delivered
                        </span>
                      )}
                    </div>
                    <h3 className="heading-sub text-slate-950 dark:text-white">
                      {selectedProject.title}
                    </h3>
                    <p className="body-copy text-slate-600 dark:text-slate-400 mt-2">
                      {selectedProject.description}
                    </p>
                  </div>

                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium rounded-md transition-colors shrink-0 self-start"
                    >
                      <span>Visit Live Site</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 py-5 border-y border-slate-200 dark:border-slate-800">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400 mb-1.5">
                      The Challenge
                    </h4>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {selectedProject.challenge}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400 mb-1.5">
                      Solution Delivered
                    </h4>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {selectedProject.solution}
                    </p>
                  </div>
                </div>

                {selectedProject.stackDetails && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-md bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800">
                    {Object.entries(selectedProject.stackDetails).map(([layer, items]) => (
                      <div key={layer}>
                        <h4 className="text-[11px] font-mono uppercase tracking-wider text-blue-700 dark:text-blue-400 mb-2">
                          {layer}
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {items.map((item) => (
                            <span
                              key={item}
                              className="px-2 py-0.5 text-xs text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-sm"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400 mb-2.5">
                    Key Deliverables
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedProject.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <Check className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 text-xs font-mono text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 rounded-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Link href="/contact" className="btn-primary py-2 px-4 text-xs group">
                    <span>Discuss a Similar Project</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container-editorial">
        {/* Section Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="eyebrow mb-2">Selected Work</p>
            <h2 className="heading-section text-slate-950 dark:text-white">
              Software shipped to production.
            </h2>
          </div>

          <Link href="/portfolio" className="link-editorial text-sm shrink-0 group">
            <span>Full portfolio</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </Reveal>

        {/* Category Filter Bar */}
        <div className="flex flex-wrap gap-2 pb-6 mb-8 border-b border-slate-200 dark:border-slate-800">
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-all duration-200 border active:scale-[0.98] ${
                activeCategory === category
                  ? "bg-slate-950 dark:bg-blue-600 text-white border-slate-950 dark:border-blue-600"
                  : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 hover:text-slate-950 dark:hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Featured Delivered Project */}
        {featuredProject && (
          <Reveal>
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center bg-white dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors duration-300 rounded-lg p-5 sm:p-6 mb-6 lg:mb-8 group">
              <div className="lg:col-span-7 space-y-3">
                <button
                  type="button"
                  onClick={() => openProject(featuredProject, 0)}
                  className="block w-full text-left focus:outline-none"
                  aria-label={`Inspect ${featuredProject.title} screenshots`}
                >
                  <ImageReveal
                    src={featuredProject.thumbnail}
                    alt={featuredProject.title}
                    className={`rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-800 ${
                      featuredProject.isScreenshot ? "aspect-[16/8.5]" : "aspect-[16/10]"
                    }`}
                    imgClassName={`${
                      featuredProject.isScreenshot ? "object-top" : "object-center"
                    } transition-transform duration-700 ease-out group-hover:scale-[1.02]`}
                  />
                </button>

                {/* Mini Screenshot Preview Strip for Multi-Screen Delivered Projects */}
                {featuredProject.gallery?.length > 1 && (
                  <div className="grid grid-cols-3 gap-2.5">
                    {featuredProject.gallery.map((shot, idx) => (
                      <button
                        key={shot.src}
                        type="button"
                        onClick={() => openProject(featuredProject, idx)}
                        className="group/thumb relative aspect-[16/8.5] rounded overflow-hidden border border-slate-200 dark:border-slate-800 hover:border-blue-600 transition-colors bg-slate-100 dark:bg-slate-950"
                        title={shot.label}
                      >
                        <img
                          src={shot.src}
                          alt={`${featuredProject.title} — ${shot.label}`}
                          loading="lazy"
                          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover/thumb:scale-105"
                        />
                        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 to-transparent px-2 py-1 text-[10px] font-medium text-white text-left truncate">
                          {shot.label}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-blue-700 dark:text-blue-400 mb-2">
                    <span>{featuredProject.category}</span>
                    {featuredProject.delivered && (
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-sans font-medium bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/25">
                        Delivered
                      </span>
                    )}
                  </div>

                  <h3 className="heading-sub text-slate-950 dark:text-white mb-2.5 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors duration-200">
                    {featuredProject.title}
                  </h3>

                  <p className="body-copy text-slate-600 dark:text-slate-400">
                    {featuredProject.description}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-slate-200/80 dark:border-slate-800">
                  <div className="flex flex-wrap gap-1.5">
                    {featuredProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 text-xs font-mono text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 rounded-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() => openProject(featuredProject, 0)}
                      className="link-editorial text-sm group/btn"
                    >
                      <span>Project Details</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                    </button>

                    {featuredProject.liveUrl && (
                      <a
                        href={featuredProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                      >
                        <span>Live Site</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* Secondary Case Studies Grid */}
        {remainingProjects.length > 0 && (
          <StaggerGroup
            stagger={0.09}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {remainingProjects.map((project) => (
              <StaggerItem key={project.id}>
                <article className="bg-white dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300 rounded-lg overflow-hidden flex flex-col justify-between h-full group">
                  <div>
                    <button
                      type="button"
                      onClick={() => openProject(project, 0)}
                      className="block w-full text-left focus:outline-none"
                      aria-label={`View ${project.title} details`}
                    >
                      <ImageReveal
                        src={project.thumbnail}
                        alt={project.title}
                        className={`w-full bg-slate-100 dark:bg-slate-800 border-b border-slate-200/80 dark:border-slate-800 ${
                          project.isScreenshot ? "aspect-[16/9]" : "aspect-[16/10]"
                        }`}
                        imgClassName={`${
                          project.isScreenshot ? "object-top" : "object-center"
                        } transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                      />
                    </button>

                    <div className="p-5 sm:p-6">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-blue-700 dark:text-blue-400 mb-1.5">
                        <span>{project.category}</span>
                        {project.delivered ? (
                          <span className="px-2 py-0.5 rounded-full text-[11px] font-sans font-medium bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/25">
                            Delivered
                          </span>
                        ) : (
                          <>
                            <span className="text-slate-300 dark:text-slate-700">/</span>
                            <span className="text-slate-500 dark:text-slate-400">
                              {project.client}
                            </span>
                          </>
                        )}
                      </div>

                      <h3 className="heading-card text-slate-950 dark:text-white mb-2 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors duration-200">
                        {project.title}
                      </h3>

                      <p className="body-copy text-slate-600 dark:text-slate-400 line-clamp-2">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 pb-5 pt-3.5 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 text-xs font-mono text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 rounded-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3.5">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                        >
                          <span>Live</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => openProject(project, 0)}
                        className="link-editorial text-sm group/btn"
                      >
                        <span>Details</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        )}
      </div>
    </section>
  );
};

export default RecentProjects;
