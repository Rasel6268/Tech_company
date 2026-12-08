"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  MotionConfig,
  useScroll,
  useSpring,
  useTransform,
  useInView,
  useReducedMotion,
  animate,
} from "framer-motion";
import { usePathname } from "next/navigation";
import { SwitchTransition, CSSTransition } from "react-transition-group";
import { SmoothScrollProvider } from "./SmoothScrollProvider";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.15,
};

/**
 * Global Motion Provider:
 * Combines Lenis smooth scrolling, GSAP ScrollTrigger sync, Framer Motion reduced-motion config,
 * and a subtle top reading progress bar.
 */
export function MotionProvider({ children }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <SmoothScrollProvider>
      <MotionConfig reducedMotion="user" transition={{ ease: EDITORIAL_EASE }}>
        <motion.div
          style={{ scaleX }}
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 h-[2px] bg-blue-700 dark:bg-blue-500 origin-left z-[60] pointer-events-none"
        />
        {children}
      </MotionConfig>
    </SmoothScrollProvider>
  );
}

/**
 * React Transition Group route transition wrapper (React 19 safe via nodeRef).
 */
export function PageTransition({ children }) {
  const pathname = usePathname();
  const nodeRef = useRef(null);

  return (
    <SwitchTransition mode="out-in">
      <CSSTransition
        key={pathname}
        nodeRef={nodeRef}
        timeout={{ enter: 380, exit: 220 }}
        classNames="rtg-page"
        unmountOnExit
      >
        <div ref={nodeRef}>{children}</div>
      </CSSTransition>
    </SwitchTransition>
  );
}

/**
 * Viewport-triggered fade-up / fade-in reveal (Framer Motion).
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 22,
  duration = 0.65,
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered container + child items for lists, cards, and team grids.
 */
export function StaggerGroup({
  children,
  className = "",
  stagger = 0.08,
  delayChildren = 0.04,
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = "", y = 20 }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={{
        hidden: prefersReduced ? { opacity: 1 } : { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: EDITORIAL_EASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Mask-based editorial image reveal with gentle scale settle and optional parallax.
 */
export function ImageReveal({
  src,
  alt,
  className = "",
  imgClassName = "",
  delay = 0,
  parallax = false,
  priority = false,
}) {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const yOffset = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <motion.div
      ref={containerRef}
      className={`overflow-hidden ${className}`}
      initial={
        prefersReduced
          ? { opacity: 1 }
          : { opacity: 0, clipPath: "inset(6% 0% 0% 0%)" }
      }
      whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.8, delay, ease: EDITORIAL_EASE }}
    >
      <motion.div
        className="w-full h-full"
        style={
          parallax && !prefersReduced ? { y: yOffset, scale: 1.08 } : undefined
        }
        initial={prefersReduced ? { scale: 1 } : { scale: 1.06 }}
        whileInView={{ scale: parallax && !prefersReduced ? 1.08 : 1 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: 1.0, delay, ease: EDITORIAL_EASE }}
      >
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      </motion.div>
    </motion.div>
  );
}

/**
 * Viewport-triggered animated numeric counter (e.g. "300+", "99.4%", "75+", "3.5+").
 */
export function AnimatedCounter({ value, className = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();

  const match = String(value).match(/^([^0-9]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
  const prefix = match ? match[1] : "";
  const numericTarget = match ? parseFloat(match[2]) : null;
  const decimals =
    match && match[2].includes(".") ? match[2].split(".")[1].length : 0;
  const suffix = match ? match[3] : "";

  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!isInView || numericTarget === null || prefersReduced) {
      setDisplay(value);
      return;
    }

    const controls = animate(0, numericTarget, {
      duration: 1.35,
      ease: EDITORIAL_EASE,
      onUpdate: (latest) => {
        const formatted =
          decimals > 0
            ? latest.toFixed(decimals)
            : Math.round(latest).toString();
        setDisplay(`${prefix}${formatted}${suffix}`);
      },
    });

    return () => controls.stop();
  }, [isInView, numericTarget, decimals, prefix, suffix, value, prefersReduced]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
