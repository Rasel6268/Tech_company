"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal, ImageReveal } from "@/components/Motion/MotionPrimitives";

const CultureGallery = () => {
  /*
   * Replaceable company culture photography:
   * Swap with real behind-the-scenes studio moments, tech talks, and celebrations.
   */
  const moments = [
    {
      src: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1200&q=85",
      alt: "Internal engineering knowledge-sharing seminar",
      caption: "Engineering architecture talks",
      span: "md:col-span-6 lg:col-span-5",
      aspect: "aspect-[4/3]",
      delay: 0,
    },
    {
      src: "https://images.unsplash.com/photo-1528901166007-3784c7dd3653?auto=format&fit=crop&w=1200&q=85",
      alt: "Developers pairing on complex system debugging",
      caption: "Pair programming sessions",
      span: "md:col-span-6 lg:col-span-4",
      aspect: "aspect-[4/3] lg:aspect-[1/1]",
      delay: 0.08,
    },
    {
      src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=85",
      alt: "Product and engineering retrospective discussion",
      caption: "Sprint reviews & planning",
      span: "md:col-span-12 lg:col-span-3",
      aspect: "aspect-[16/9] lg:aspect-[3/4]",
      delay: 0.16,
    },
  ];

  return (
    <section className="section-padding bg-white dark:bg-[#090e1a] border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="container-editorial">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="eyebrow mb-2">Company Culture</p>
            <h2 className="heading-section text-slate-950 dark:text-white">
              Behind the scenes.
            </h2>
          </div>

          <Link href="/careers" className="link-editorial text-sm shrink-0 group">
            <span>Open roles</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6 items-start">
          {moments.map((moment) => (
            <figure key={moment.caption} className={`${moment.span} group`}>
              <ImageReveal
                src={moment.src}
                alt={moment.alt}
                className={`${moment.aspect} w-full rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800`}
                imgClassName="object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                delay={moment.delay}
              />
              <Reveal delay={moment.delay + 0.08}>
                <figcaption className="pt-2.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {moment.caption}
                </figcaption>
              </Reveal>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CultureGallery;
