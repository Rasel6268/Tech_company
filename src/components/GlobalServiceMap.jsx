"use client";
import React, { useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  Globe2,
  Radio,
  Sparkles,
  Clock,
  MapPin,
  Layers,
} from "lucide-react";
import CountryFlag from "@/components/Shared/CountryFlag";
import {
  EDITORIAL_EASE,
  Reveal,
} from "@/components/Motion/MotionPrimitives";
import {
  MAP_VIEWBOX,
  SPHERE_PATH,
  GRATICULE_PATH,
  WORLD_BASE_PATH,
  SERVICE_COUNTRY_PATHS,
  SERVICE_COORDS,
} from "@/data/worldMapData";

const BD = SERVICE_COORDS.BD;

const SERVICE_MARKETS = [
  {
    code: "BD",
    name: "Bangladesh",
    city: "Dhaka",
    role: "Global Headquarters",
    badge: "HQ · Origin",
    isHQ: true,
    timezone: "UTC+6",
    corridor: "Engineering Studio & Delivery Hub",
    distance: "Primary Operations Center",
    summary:
      "Home to QuisitiveTech's core engineering squads, product designers, and solution architects driving local and global delivery.",
    services: ["Full-Stack Engineering", "Product Design", "Cloud & AI Hub"],
    coords: SERVICE_COORDS.BD,
    accent: "#10b981",
    accentSoft: "#34d399",
    badgePosition: "right",
  },
  {
    code: "IN",
    name: "India",
    city: "Mumbai · Bengaluru",
    role: "International Service Market",
    badge: "South Asia",
    isHQ: false,
    timezone: "UTC+5:30",
    corridor: "Dhaka, BD → India",
    distance: "1,650 km · Real-Time Overlap",
    summary:
      "Partnering with high-growth technology ventures and enterprises on scalable SaaS platforms, API ecosystems, and mobile products.",
    services: ["Web Platforms", "Mobile Apps", "API Architecture"],
    coords: SERVICE_COORDS.IN,
    arcPath: `M ${BD.x} ${BD.y} Q 782 280 ${SERVICE_COORDS.IN.x} ${SERVICE_COORDS.IN.y}`,
    drawDelay: 0.35,
    drawDuration: 0.85,
    pulseDuration: "2.6s",
    accent: "#38bdf8",
    accentSoft: "#7dd3fc",
    badgePosition: "left",
  },
  {
    code: "ZA",
    name: "South Africa",
    city: "Johannesburg · Cape Town",
    role: "International Service Market",
    badge: "Southern Africa",
    isHQ: false,
    timezone: "UTC+2",
    corridor: "Dhaka, BD → South Africa",
    distance: "8,620 km · Dedicated Delivery",
    summary:
      "Delivering reliable fintech portals, business automation systems, and cloud-native web applications for South African organizations.",
    services: ["Enterprise Portals", "Cloud & DevOps", "Custom Software"],
    coords: SERVICE_COORDS.ZA,
    arcPath: `M ${BD.x} ${BD.y} Q 805 385 ${SERVICE_COORDS.ZA.x} ${SERVICE_COORDS.ZA.y}`,
    drawDelay: 0.55,
    drawDuration: 1.2,
    pulseDuration: "3.5s",
    accent: "#60a5fa",
    accentSoft: "#93c5fd",
    badgePosition: "left",
  },
  {
    code: "MX",
    name: "Mexico",
    city: "Mexico City · Monterrey",
    role: "International Service Market",
    badge: "North America",
    isHQ: false,
    timezone: "UTC-6",
    corridor: "Dhaka, BD → Mexico",
    distance: "14,950 km · Cross-Continent",
    summary:
      "Engineering modern digital commerce, AI-assisted workflows, and responsive web platforms tailored for Mexico and Americas teams.",
    services: ["Digital Commerce", "AI & Automation", "UI/UX Systems"],
    coords: SERVICE_COORDS.MX,
    arcPath: `M ${BD.x} ${BD.y} Q 548 28 ${SERVICE_COORDS.MX.x} ${SERVICE_COORDS.MX.y}`,
    drawDelay: 0.75,
    drawDuration: 1.45,
    pulseDuration: "4.4s",
    accent: "#818cf8",
    accentSoft: "#a5b4fc",
    badgePosition: "bottom",
  },
];

const INTERNATIONAL_MARKETS = SERVICE_MARKETS.filter((m) => !m.isHQ);

export default function GlobalServiceMap({ surface = "white" }) {
  const uid = useId().replace(/:/g, "");
  const mapStageRef = useRef(null);
  const isInView = useInView(mapStageRef, { once: true, amount: 0.2 });
  const prefersReduced = useReducedMotion();

  const [selectedCountry, setSelectedCountry] = useState("ALL");
  const [hoveredCountry, setHoveredCountry] = useState(null);

  const activeFocus = hoveredCountry || selectedCountry;

  const activeMarketObj = useMemo(() => {
    if (activeFocus === "ALL") return null;
    return SERVICE_MARKETS.find((m) => m.code === activeFocus) || null;
  }, [activeFocus]);

  const surfaceClass =
    surface === "muted"
      ? "bg-[#f8fafc] dark:bg-[#0c1222]"
      : surface === "subtle"
        ? "bg-gradient-to-b from-slate-50/70 via-white to-slate-50/70 dark:from-[#0b1120] dark:via-[#090e1a] dark:to-[#0b1120]"
        : "bg-white dark:bg-[#090e1a]";

  const isRouteHighlighted = (code) =>
    activeFocus === "ALL" || activeFocus === "BD" || activeFocus === code;

  const isCountryHighlighted = (code) =>
    activeFocus === "ALL" || activeFocus === code || (code === "BD" && activeFocus !== "ALL");

  const getBadgeTransformClass = (pos) => {
    switch (pos) {
      case "right":
        return "translate-x-[22px] md:translate-x-[26px] -translate-y-1/2";
      case "left":
        return "-translate-x-[calc(100%+14px)] -translate-y-1/2";
      case "bottom":
        return "-translate-x-1/2 translate-y-[16px]";
      default:
        return "-translate-x-1/2 -translate-y-[calc(100%+14px)]";
    }
  };

  return (
    <section
      className={`section-padding ${surfaceClass} border-b border-slate-200/80 dark:border-slate-800/80 overflow-hidden`}
    >
      <div className="container-editorial">
        {/* Editorial Header Row */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 lg:mb-10">
          <div className="max-w-2xl">
            <p className="eyebrow mb-2.5 flex items-center gap-2">
              <Globe2 className="w-3.5 h-3.5" />
              <span>Global Service Footprint</span>
            </p>
            <h2 className="heading-section text-slate-950 dark:text-white mb-3">
              Engineered in Bangladesh. Connected to clients worldwide.
            </h2>
            <p className="body-lead text-slate-600 dark:text-slate-400">
              We deliver production software across borders—actively serving organizations in{" "}
              <span className="font-medium text-slate-900 dark:text-slate-200">
                Bangladesh, India, South Africa, and Mexico
              </span>
              .
            </p>
          </div>

          {/* Compact Live Footprint Summary */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-100/90 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>4 Active Countries</span>
              <span className="text-slate-300 dark:text-slate-700">·</span>
              <span>3 Continents</span>
            </div>

            <Link
              href="/contact"
              className="link-editorial text-sm group whitespace-nowrap"
            >
              <span>Partner globally</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        {/* Cinematic Interactive World Map Stage */}
        <motion.div
          ref={mapStageRef}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.99 }}
          animate={
            isInView
              ? { opacity: 1, y: 0, scale: 1 }
              : prefersReduced
                ? { opacity: 1 }
                : { opacity: 0, y: 24, scale: 0.99 }
          }
          transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
          className="relative rounded-2xl bg-[#060c1b] border border-slate-200/90 dark:border-slate-800/90 shadow-[0_24px_60px_-24px_rgba(11,19,43,0.45)] overflow-hidden"
        >
          {/* Ambient Atmospheric Radial Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 60% 55% at 74% 42%, rgba(37, 99, 235, 0.22) 0%, rgba(14, 165, 233, 0.08) 38%, transparent 72%), radial-gradient(ellipse 45% 45% at 24% 46%, rgba(99, 102, 241, 0.14) 0%, transparent 70%), radial-gradient(ellipse 40% 40% at 57% 75%, rgba(56, 189, 248, 0.12) 0%, transparent 70%)",
            }}
          />

          {/* Subtle Top Architectural HUD Controls */}
          <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/[0.07] bg-slate-950/45 backdrop-blur-md">
            <div className="flex items-center gap-2.5 text-xs text-slate-300">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-blue-500/15 border border-blue-400/30 text-blue-400">
                <Radio className="w-3.5 h-3.5" />
              </span>
              <span className="font-mono uppercase tracking-[0.12em] text-[11px] text-slate-300">
                Live Service Network
              </span>
              <span className="hidden sm:inline text-slate-600">|</span>
              <span className="hidden sm:inline text-slate-400">
                Origin: QuisitiveTech HQ, Dhaka
              </span>
            </div>

            {/* Interactive Corridor Filter Pills with Smooth layoutId Transition */}
            <div
              className="flex flex-wrap items-center gap-1 bg-slate-900/80 border border-white/[0.08] rounded-lg p-1"
              role="tablist"
              aria-label="Filter service countries on map"
            >
              {[
                { key: "ALL", label: "All Routes" },
                { key: "BD", label: "Bangladesh" },
                { key: "IN", label: "India" },
                { key: "ZA", label: "South Africa" },
                { key: "MX", label: "Mexico" },
              ].map((tab) => {
                const isSelected = selectedCountry === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCountry(tab.key)}
                    onMouseEnter={() =>
                      setHoveredCountry(tab.key === "ALL" ? null : tab.key)
                    }
                    onMouseLeave={() => setHoveredCountry(null)}
                    className={`relative px-2.5 py-1 rounded-md text-[11px] sm:text-xs font-medium transition-colors duration-200 inline-flex items-center gap-1.5 ${isSelected
                      ? "text-white"
                      : "text-slate-400 hover:text-slate-200"
                      }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId={`map-filter-pill-${uid}`}
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-md bg-blue-600/90 shadow-[0_0_16px_rgba(37,99,235,0.45)]"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      {tab.key !== "ALL" && (
                        <CountryFlag
                          code={tab.key}
                          className="w-3.5 h-2.5 rounded-[2px]"
                        />
                      )}
                      <span>{tab.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Responsive Map Viewport (Exact 1100:540 Natural Earth Aspect Ratio) */}
          <div className="relative w-full aspect-[1100/540] min-h-[260px] sm:min-h-[380px] select-none">
            <svg
              viewBox={`0 0 ${MAP_VIEWBOX.width} ${MAP_VIEWBOX.height}`}
              className="w-full h-full block"
              role="img"
              aria-label="World map showing QuisitiveTech headquarters in Bangladesh connected by animated lines to service locations in India, South Africa, and Mexico"
            >
              <defs>
                {/* Ocean Sphere Backdrop Gradient */}
                <radialGradient
                  id={`ocean-grad-${uid}`}
                  cx="55%"
                  cy="45%"
                  r="65%"
                >
                  <stop offset="0%" stopColor="#0f1c38" stopOpacity="0.85" />
                  <stop offset="65%" stopColor="#091124" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#050a16" stopOpacity="1" />
                </radialGradient>

                {/* Bangladesh HQ Country Highlight Fill */}
                <linearGradient
                  id={`bd-fill-${uid}`}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>

                {/* International Service Country Highlight Fill */}
                <linearGradient
                  id={`service-fill-${uid}`}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#2563eb" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.85" />
                </linearGradient>

                <linearGradient
                  id={`service-fill-active-${uid}`}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#67e8f9" />
                </linearGradient>

                {/* Per-Route Gradient Beams Originating from Bangladesh Logo */}
                <linearGradient
                  id={`arc-grad-IN-${uid}`}
                  gradientUnits="userSpaceOnUse"
                  x1={BD.x}
                  y1={BD.y}
                  x2={SERVICE_COORDS.IN.x}
                  y2={SERVICE_COORDS.IN.y}
                >
                  <stop offset="0%" stopColor="#34d399" />
                  <stop offset="45%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#fbbf24" />
                </linearGradient>

                <linearGradient
                  id={`arc-grad-ZA-${uid}`}
                  gradientUnits="userSpaceOnUse"
                  x1={BD.x}
                  y1={BD.y}
                  x2={SERVICE_COORDS.ZA.x}
                  y2={SERVICE_COORDS.ZA.y}
                >
                  <stop offset="0%" stopColor="#34d399" />
                  <stop offset="50%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#38bdf8" />
                </linearGradient>

                <linearGradient
                  id={`arc-grad-MX-${uid}`}
                  gradientUnits="userSpaceOnUse"
                  x1={BD.x}
                  y1={BD.y}
                  x2={SERVICE_COORDS.MX.x}
                  y2={SERVICE_COORDS.MX.y}
                >
                  <stop offset="0%" stopColor="#34d399" />
                  <stop offset="50%" stopColor="#60a5fa" />
                  <stop offset="100%" stopColor="#818cf8" />
                </linearGradient>

                {/* Soft Motion-Graphic Neon Glow Filters */}
                <filter
                  id={`arc-glow-${uid}`}
                  x="-25%"
                  y="-25%"
                  width="150%"
                  height="150%"
                >
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                <filter
                  id={`hub-glow-${uid}`}
                  x="-50%"
                  y="-50%"
                  width="200%"
                  height="200%"
                >
                  <feGaussianBlur stdDeviation="6" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                {/* Circular ClipPath for QuisitiveTech Company Logo on Bangladesh */}
                <clipPath id={`bd-logo-clip-${uid}`}>
                  <circle cx={BD.x} cy={BD.y} r="13.5" />
                </clipPath>

                {/* Reusable Motion Paths for Traveling Light Packets */}
                {INTERNATIONAL_MARKETS.map((market) => (
                  <path
                    key={`mpath-def-${market.code}`}
                    id={`route-path-${market.code}-${uid}`}
                    d={market.arcPath}
                  />
                ))}
              </defs>

              {/* 1. Natural Earth Globe Silhouette & Graticule Coordinate Mesh */}
              <path
                d={SPHERE_PATH}
                fill={`url(#ocean-grad-${uid})`}
                stroke="rgba(148, 163, 184, 0.14)"
                strokeWidth="0.9"
              />
              <path
                d={GRATICULE_PATH}
                fill="none"
                stroke="rgba(148, 163, 184, 0.08)"
                strokeWidth="0.65"
                strokeDasharray="2 4"
              />

              {/* 2. All Non-Target World Countries (Single Optimized Path) */}
              <path
                d={WORLD_BASE_PATH}
                fill="#131f38"
                stroke="#1f3256"
                strokeWidth="0.65"
                strokeLinejoin="round"
              />

              {/* 3. Highlighted Service Country Territories (BD, IN, ZA, MX) */}
              {SERVICE_MARKETS.map((market) => {
                const countryPath = SERVICE_COUNTRY_PATHS[market.code];
                if (!countryPath) return null;
                const focused = isCountryHighlighted(market.code);
                const directlyActive = activeFocus === market.code;

                return (
                  <motion.path
                    key={`country-${market.code}`}
                    d={countryPath}
                    fill={
                      market.isHQ
                        ? `url(#bd-fill-${uid})`
                        : directlyActive
                          ? `url(#service-fill-active-${uid})`
                          : `url(#service-fill-${uid})`
                    }
                    stroke={
                      market.isHQ
                        ? "#6ee7b7"
                        : directlyActive
                          ? "#bae6fd"
                          : "#60a5fa"
                    }
                    strokeWidth={directlyActive ? 1.5 : 0.95}
                    strokeLinejoin="round"
                    initial={false}
                    animate={{
                      opacity: focused ? 1 : 0.35,
                    }}
                    transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                    className="cursor-pointer transition-[filter] duration-300"
                    style={
                      directlyActive || market.isHQ
                        ? { filter: `url(#arc-glow-${uid})` }
                        : undefined
                    }
                    onMouseEnter={() => setHoveredCountry(market.code)}
                    onMouseLeave={() => setHoveredCountry(null)}
                    onClick={() =>
                      setSelectedCountry((prev) =>
                        prev === market.code ? "ALL" : market.code
                      )
                    }
                  />
                );
              })}

              {/* 4. Animated Curved Connection Lines from Bangladesh Company Logo to Every Service Country */}
              {INTERNATIONAL_MARKETS.map((market) => {
                const highlighted = isRouteHighlighted(market.code);
                const directlyFocused = activeFocus === market.code;

                return (
                  <g key={`route-${market.code}`}>
                    {/* Layer A: Subtle dashed network guide rail */}
                    <motion.path
                      d={market.arcPath}
                      fill="none"
                      stroke="rgba(148, 163, 184, 0.22)"
                      strokeWidth={directlyFocused ? 1.4 : 1}
                      strokeDasharray="4 6"
                      initial={{ opacity: 0 }}
                      animate={{
                        opacity: isInView ? (highlighted ? 0.55 : 0.14) : 0,
                      }}
                      transition={{ duration: 0.6, delay: market.drawDelay }}
                    />

                    {/* Layer B: Soft diffused luminous energy aura beam */}
                    <motion.path
                      d={market.arcPath}
                      fill="none"
                      stroke={`url(#arc-grad-${market.code}-${uid})`}
                      strokeWidth={directlyFocused ? 6.5 : 4.5}
                      strokeLinecap="round"
                      filter={`url(#arc-glow-${uid})`}
                      initial={
                        prefersReduced
                          ? { pathLength: 1, opacity: 0.45 }
                          : { pathLength: 0, opacity: 0 }
                      }
                      animate={
                        isInView
                          ? {
                            pathLength: 1,
                            opacity: directlyFocused
                              ? 0.65
                              : highlighted
                                ? 0.38
                                : 0.08,
                          }
                          : { pathLength: 0, opacity: 0 }
                      }
                      transition={{
                        pathLength: {
                          duration: market.drawDuration,
                          delay: market.drawDelay,
                          ease: EDITORIAL_EASE,
                        },
                        opacity: { duration: 0.45 },
                      }}
                    />

                    {/* Layer C: Crisp core animated route line drawing from Bangladesh HQ logo */}
                    <motion.path
                      d={market.arcPath}
                      fill="none"
                      stroke={`url(#arc-grad-${market.code}-${uid})`}
                      strokeWidth={directlyFocused ? 2.7 : 2}
                      strokeLinecap="round"
                      initial={
                        prefersReduced
                          ? { pathLength: 1, opacity: 1 }
                          : { pathLength: 0, opacity: 0 }
                      }
                      animate={
                        isInView
                          ? {
                            pathLength: 1,
                            opacity: highlighted ? 1 : 0.2,
                          }
                          : { pathLength: 0, opacity: 0 }
                      }
                      transition={{
                        pathLength: {
                          duration: market.drawDuration,
                          delay: market.drawDelay,
                          ease: EDITORIAL_EASE,
                        },
                        opacity: { duration: 0.4 },
                      }}
                    />

                    {/* Layer D: Animated Flow Pulses (Traveling Data Comets from Bangladesh Logo to Destination) */}
                    {isInView && !prefersReduced && highlighted && (
                      <motion.g
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{
                          delay: market.drawDelay + market.drawDuration * 0.5,
                          duration: 0.65,
                          ease: EDITORIAL_EASE,
                        }}
                      >
                        {/* Outer glowing halo packet */}
                        <circle
                          r={directlyFocused ? 6.5 : 5}
                          fill={market.accent}
                          opacity="0"
                          filter={`url(#arc-glow-${uid})`}
                        >
                          <animateMotion
                            dur={market.pulseDuration}
                            begin="0s"
                            repeatCount="indefinite"
                            keyPoints="0;1"
                            keyTimes="0;1"
                            calcMode="spline"
                            keySplines="0.4 0 0.2 1"
                          >
                            <mpath href={`#route-path-${market.code}-${uid}`} />
                          </animateMotion>
                          <animate
                            attributeName="opacity"
                            values="0;0.55;0.55;0"
                            keyTimes="0;0.12;0.86;1"
                            dur={market.pulseDuration}
                            begin="0s"
                            repeatCount="indefinite"
                          />
                        </circle>

                        {/* Bright plasma core comet */}
                        <circle
                          r={directlyFocused ? 3.2 : 2.5}
                          fill="#ffffff"
                          opacity="0"
                        >
                          <animateMotion
                            dur={market.pulseDuration}
                            begin="0s"
                            repeatCount="indefinite"
                            keyPoints="0;1"
                            keyTimes="0;1"
                            calcMode="spline"
                            keySplines="0.4 0 0.2 1"
                          >
                            <mpath href={`#route-path-${market.code}-${uid}`} />
                          </animateMotion>
                          <animate
                            attributeName="opacity"
                            values="0;1;1;0"
                            keyTimes="0;0.12;0.86;1"
                            dur={market.pulseDuration}
                            begin="0s"
                            repeatCount="indefinite"
                          />
                        </circle>

                        {/* Second staggered micro-pulse for continuous motion graphic cadence */}
                        <circle
                          r="2"
                          fill={market.accentSoft}
                          opacity="0"
                        >
                          <animateMotion
                            dur={market.pulseDuration}
                            begin={`${parseFloat(market.pulseDuration) * 0.5}s`}
                            repeatCount="indefinite"
                            keyPoints="0;1"
                            keyTimes="0;1"
                            calcMode="spline"
                            keySplines="0.4 0 0.2 1"
                          >
                            <mpath href={`#route-path-${market.code}-${uid}`} />
                          </animateMotion>
                          <animate
                            attributeName="opacity"
                            values="0;0.9;0.9;0"
                            keyTimes="0;0.12;0.86;1"
                            dur={market.pulseDuration}
                            begin={`${parseFloat(market.pulseDuration) * 0.5}s`}
                            repeatCount="indefinite"
                          />
                        </circle>
                      </motion.g>
                    )}
                  </g>
                );
              })}

              {/* 5. Destination Country Beacons & Expanding Arrival Ripples (IN, ZA, MX) */}
              {INTERNATIONAL_MARKETS.map((market) => {
                const { x, y } = market.coords;
                const highlighted = isRouteHighlighted(market.code);
                const directlyFocused = activeFocus === market.code;
                const arrivalDelay = market.drawDelay + market.drawDuration * 0.78;

                return (
                  <g
                    key={`beacon-${market.code}`}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredCountry(market.code)}
                    onMouseLeave={() => setHoveredCountry(null)}
                    onClick={() =>
                      setSelectedCountry((prev) =>
                        prev === market.code ? "ALL" : market.code
                      )
                    }
                  >
                    {/* Continuous expanding radar pulse at destination */}
                    {isInView && !prefersReduced && highlighted && (
                      <motion.circle
                        cx={x}
                        cy={y}
                        r="6"
                        fill="none"
                        stroke={market.accent}
                        strokeWidth="1.4"
                        vectorEffect="non-scaling-stroke"
                        style={{ transformOrigin: `${x}px ${y}px` }}
                        initial={{ scale: 0.9, opacity: 0.85 }}
                        animate={{ scale: directlyFocused ? 3.8 : 2.9, opacity: 0 }}
                        transition={{
                          duration: 2.2,
                          delay: arrivalDelay,
                          repeat: Infinity,
                          ease: "easeOut",
                        }}
                      />
                    )}

                    {/* Target halo ring */}
                    <motion.circle
                      cx={x}
                      cy={y}
                      r={directlyFocused ? 11 : 8.5}
                      fill={market.accent}
                      fillOpacity={directlyFocused ? 0.28 : 0.16}
                      stroke={market.accentSoft}
                      strokeWidth={directlyFocused ? 1.5 : 1}
                      initial={prefersReduced ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                      animate={
                        isInView
                          ? { scale: 1, opacity: highlighted ? 1 : 0.3 }
                          : { scale: 0, opacity: 0 }
                      }
                      style={{ transformOrigin: `${x}px ${y}px` }}
                      transition={{
                        duration: 0.45,
                        delay: arrivalDelay,
                        ease: EDITORIAL_EASE,
                      }}
                    />

                    {/* Crisp core pin dot */}
                    <motion.circle
                      cx={x}
                      cy={y}
                      r={directlyFocused ? 4.8 : 3.8}
                      fill="#ffffff"
                      stroke={market.accent}
                      strokeWidth="2"
                      initial={prefersReduced ? { scale: 1 } : { scale: 0 }}
                      animate={isInView ? { scale: 1 } : { scale: 0 }}
                      style={{ transformOrigin: `${x}px ${y}px` }}
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 22,
                        delay: arrivalDelay,
                      }}
                    />
                  </g>
                );
              })}

              {/* 6. Bangladesh Origin HQ Hub with QuisitiveTech Company Logo */}
              <g
                className="cursor-pointer"
                onMouseEnter={() => setHoveredCountry("BD")}
                onMouseLeave={() => setHoveredCountry(null)}
                onClick={() =>
                  setSelectedCountry((prev) => (prev === "BD" ? "ALL" : "BD"))
                }
              >
                {/* Dual Sonar Pulse Waves Radiating from Company Logo */}
                {isInView && !prefersReduced && (
                  <>
                    <motion.circle
                      cx={BD.x}
                      cy={BD.y}
                      r="17"
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="1.6"
                      vectorEffect="non-scaling-stroke"
                      style={{ transformOrigin: `${BD.x}px ${BD.y}px` }}
                      initial={{ scale: 1, opacity: 0.78 }}
                      animate={{ scale: 2.75, opacity: 0 }}
                      transition={{
                        duration: 2.8,
                        repeat: Infinity,
                        ease: "easeOut",
                      }}
                    />
                    <motion.circle
                      cx={BD.x}
                      cy={BD.y}
                      r="17"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="1.25"
                      vectorEffect="non-scaling-stroke"
                      style={{ transformOrigin: `${BD.x}px ${BD.y}px` }}
                      initial={{ scale: 1, opacity: 0.65 }}
                      animate={{ scale: 2.4, opacity: 0 }}
                      transition={{
                        duration: 2.8,
                        delay: 1.4,
                        repeat: Infinity,
                        ease: "easeOut",
                      }}
                    />
                  </>
                )}

                {/* Slow Rotating Dashed Orbital Tech Ring Around Bangladesh HQ Logo */}
                <motion.g
                  style={{ transformOrigin: `${BD.x}px ${BD.y}px` }}
                  animate={prefersReduced ? undefined : { rotate: 360 }}
                  transition={{
                    duration: 22,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <circle
                    cx={BD.x}
                    cy={BD.y}
                    r="23.5"
                    fill="none"
                    stroke="rgba(56, 189, 248, 0.55)"
                    strokeWidth="1.1"
                    strokeDasharray="4 4"
                  />
                </motion.g>

                {/* Luminous Company Logo Emblem Disc Anchored Right on Bangladesh */}
                <motion.g
                  style={{ transformOrigin: `${BD.x}px ${BD.y}px` }}
                  initial={
                    prefersReduced
                      ? { scale: 1, opacity: 1 }
                      : { scale: 0.35, opacity: 0 }
                  }
                  animate={
                    isInView
                      ? {
                        scale: activeFocus === "BD" ? 1.12 : 1,
                        opacity: 1,
                      }
                      : { scale: 0.35, opacity: 0 }
                  }
                  transition={{
                    type: "spring",
                    stiffness: 280,
                    damping: 22,
                    delay: 0.15,
                  }}
                >
                  {/* Backlight Glow Halo */}
                  <circle
                    cx={BD.x}
                    cy={BD.y}
                    r="18.5"
                    fill="#2563eb"
                    fillOpacity="0.32"
                    filter={`url(#hub-glow-${uid})`}
                  />

                  {/* Crisp White Circular Emblem Housing the Company Logo */}
                  <circle
                    cx={BD.x}
                    cy={BD.y}
                    r="16"
                    fill="#ffffff"
                    stroke="#38bdf8"
                    strokeWidth="2.2"
                  />

                  {/* Official QuisitiveTech Logo Icon */}
                  <image
                    href="/logo-icon.png"
                    x={BD.x - 13}
                    y={BD.y - 13}
                    width="26"
                    height="26"
                    preserveAspectRatio="xMidYMid meet"
                    clipPath={`url(#bd-logo-clip-${uid})`}
                  />
                </motion.g>
              </g>
            </svg>

            {/* 7. Floating Glass Country Flag Badges Over Exact Coordinates (Tablet/Desktop) */}
            <div className="pointer-events-none absolute inset-0 hidden sm:block z-10">
              {SERVICE_MARKETS.map((market) => {
                const leftPct = (market.coords.x / MAP_VIEWBOX.width) * 100;
                const topPct = (market.coords.y / MAP_VIEWBOX.height) * 100;
                const focused = isCountryHighlighted(market.code);
                const directlyActive = activeFocus === market.code;
                const revealDelay = market.isHQ
                  ? 0.25
                  : market.drawDelay + market.drawDuration * 0.72;

                return (
                  <div
                    key={`pill-${market.code}`}
                    className="absolute"
                    style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                  >
                    <div className={getBadgeTransformClass(market.badgePosition)}>
                      <motion.button
                        type="button"
                        aria-pressed={selectedCountry === market.code}
                        aria-label={`${market.name} — ${market.role}`}
                        onMouseEnter={() => setHoveredCountry(market.code)}
                        onMouseLeave={() => setHoveredCountry(null)}
                        onClick={() =>
                          setSelectedCountry((prev) =>
                            prev === market.code ? "ALL" : market.code
                          )
                        }
                        initial={
                          prefersReduced
                            ? { opacity: 1 }
                            : { opacity: 0, scale: 0.88 }
                        }
                        animate={
                          isInView
                            ? {
                              opacity: focused ? 1 : 0.42,
                              scale: directlyActive ? 1.06 : 1,
                            }
                            : { opacity: 0, scale: 0.88 }
                        }
                        transition={{
                          duration: 0.45,
                          delay: isInView ? revealDelay : 0,
                          ease: EDITORIAL_EASE,
                        }}
                        className={`pointer-events-auto group flex items-center gap-2 px-2.5 py-1.5 rounded-lg backdrop-blur-md border text-left transition-colors duration-300 shadow-[0_10px_28px_-8px_rgba(0,0,0,0.65)] ${market.isHQ
                          ? "bg-slate-950/90 border-emerald-400/50 hover:border-emerald-300"
                          : directlyActive
                            ? "bg-slate-950/95 border-sky-400/75 shadow-[0_0_24px_rgba(56,189,248,0.28)]"
                            : "bg-slate-950/80 border-white/15 hover:border-sky-400/55"
                          }`}
                      >
                        <CountryFlag
                          code={market.code}
                          className="w-6 h-4 shrink-0"
                          title={`Flag of ${market.name}`}
                        />
                        <div className="leading-tight whitespace-nowrap">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[11px] md:text-xs font-semibold text-white tracking-tight">
                              {market.name}
                            </span>
                            {market.isHQ && (
                              <span className="px-1.5 py-[1px] rounded text-[9px] font-mono font-semibold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-400/35">
                                HQ
                              </span>
                            )}
                          </div>
                          <div className="text-[10px] text-slate-400 font-mono">
                            {market.isHQ ? "QuisitiveTech Hub" : market.badge}
                          </div>
                        </div>
                      </motion.button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 8. Smooth-Transitioning Active Corridor Telemetry Footer Inside Map Frame */}
          <div className="relative z-20 border-t border-white/[0.08] bg-slate-950/75 backdrop-blur-md px-4 sm:px-6 py-4">
            <AnimatePresence mode="wait">
              {activeMarketObj ? (
                <motion.div
                  key={activeMarketObj.code}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                  className="flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex items-start sm:items-center gap-3.5">
                    <div className="relative flex items-center justify-center p-1.5 rounded-lg bg-white/[0.05] border border-white/10 shrink-0">
                      <CountryFlag
                        code={activeMarketObj.code}
                        className="w-9 h-6"
                      />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-0.5">
                        <h3 className="text-sm sm:text-base font-semibold text-white">
                          {activeMarketObj.name}
                        </h3>
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-blue-500/15 text-sky-300 border border-sky-400/25">
                          {activeMarketObj.corridor}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-300/90 max-w-2xl">
                        {activeMarketObj.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {activeMarketObj.services.map((svc) => (
                      <span
                        key={svc}
                        className="text-[11px] font-mono text-slate-300 bg-white/[0.06] border border-white/10 px-2.5 py-1 rounded-md"
                      >
                        {svc}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="ALL_OVERVIEW"
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                  className="flex flex-col md:flex-row md:items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center p-1 shadow-sm ring-2 ring-sky-400/50 shrink-0">
                      <img
                        src="/logo-icon.png"
                        alt="QuisitiveTech"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300">
                      <span className="font-semibold text-white">
                        Direct Delivery Corridors:
                      </span>{" "}
                      Hover or select any country flag to inspect our service corridor from Bangladesh HQ.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                      <span>Bangladesh HQ</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
                      <span>International Service Markets</span>
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Interactive 4-Country Editorial Directory Cards (Synced Bidirectionally with Map) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 mt-6">
          {SERVICE_MARKETS.map((market, idx) => {
            const isSelected = selectedCountry === market.code;
            const isHovered = hoveredCountry === market.code;
            const active = isSelected || isHovered;

            return (
              <motion.button
                key={`card-${market.code}`}
                type="button"
                aria-pressed={isSelected}
                onMouseEnter={() => setHoveredCountry(market.code)}
                onMouseLeave={() => setHoveredCountry(null)}
                onClick={() =>
                  setSelectedCountry((prev) =>
                    prev === market.code ? "ALL" : market.code
                  )
                }
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: EDITORIAL_EASE,
                }}
                whileHover={prefersReduced ? undefined : { y: -3 }}
                className={`group relative text-left rounded-xl p-5 border transition-all duration-300 flex flex-col justify-between ${active
                  ? "bg-blue-50/70 dark:bg-blue-950/30 border-blue-500/70 dark:border-blue-500/70 shadow-[0_12px_30px_-14px_rgba(37,99,235,0.35)]"
                  : "bg-[#f8fafc] dark:bg-slate-900/60 border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
                  }`}
              >
                <div>
                  {/* Flag + Status Pill */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2.5">
                      <CountryFlag
                        code={market.code}
                        className="w-8 h-[22px] shadow-sm"
                        title={`Flag of ${market.name}`}
                      />
                      {market.isHQ && (
                        <span className="w-6 h-6 rounded-full bg-white border border-slate-200 dark:border-slate-700 p-0.5 flex items-center justify-center shadow-xs">
                          <img
                            src="/logo-icon.png"
                            alt="QuisitiveTech Logo"
                            className="w-full h-full object-contain"
                          />
                        </span>
                      )}
                    </div>

                    <span
                      className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border ${market.isHQ
                        ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/25"
                        : "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/25"
                        }`}
                    >
                      {market.badge}
                    </span>
                  </div>

                  {/* Country Name & City */}
                  <h3 className="text-base font-semibold text-slate-950 dark:text-white mb-1 flex items-center justify-between gap-2">
                    <span>{market.name}</span>
                    <Sparkles
                      className={`w-3.5 h-3.5 transition-opacity duration-200 ${active
                        ? "opacity-100 text-blue-600 dark:text-sky-400"
                        : "opacity-0 group-hover:opacity-60 text-slate-400"
                        }`}
                    />
                  </h3>

                  <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mb-3">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                      <span>{market.city}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                      <Clock className="w-3 h-3" />
                      <span>{market.timezone}</span>
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                    {market.summary}
                  </p>
                </div>

                {/* Delivery Focus Footer */}
                <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800/90 flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <Layers className="w-3 h-3 text-blue-600 dark:text-blue-400 shrink-0" />
                    <span className="truncate">{market.services[0]}</span>
                  </span>
                  <span className="text-blue-700 dark:text-blue-400 font-medium shrink-0">
                    {isSelected ? "Focused" : "View route"}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
