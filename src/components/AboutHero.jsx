"use client";
import React from "react";
import { Reveal, ImageReveal } from "@/components/Motion/MotionPrimitives";

const AboutHero = () => {
  return (
    <section className="bg-white dark:bg-[#090e1a] pt-32 md:pt-36 pb-16 md:pb-24 border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow mb-4">About QuisitiveTech</p>
            <h1 className="heading-page text-slate-950 dark:text-white mb-6">
              Engineering teams committed to clarity, craftsmanship, and longevity.
            </h1>
            <p className="body-lead text-slate-600 dark:text-slate-400 max-w-2xl">
              We are a multidisciplinary group of software engineers, cloud architects, and product designers helping companies build dependable digital platforms.
            </p>
          </Reveal>
          <div className="lg:col-span-5">
            <ImageReveal
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=85"
              alt="QuisitiveTech leadership and engineering strategy session"
              className="aspect-[16/10] w-full rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800"
              imgClassName="object-center"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
