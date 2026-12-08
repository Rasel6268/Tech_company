"use client";
import React from "react";

/**
 * Crisp, cross-platform SVG country flags (avoids Windows emoji fallback to "BD/IN/ZA/MX" text).
 * Supported ISO codes: "BD" (Bangladesh), "IN" (India), "ZA" (South Africa), "MX" (Mexico).
 */
export default function CountryFlag({ code, className = "w-6 h-4", title }) {
  const normalized = String(code || "").toUpperCase();

  if (normalized === "BD") {
    return (
      <svg
        viewBox="0 0 36 24"
        className={`inline-block shrink-0 rounded-[3px] overflow-hidden shadow-xs ring-1 ring-black/15 dark:ring-white/15 ${className}`}
        role="img"
        aria-label={title || "Flag of Bangladesh"}
      >
        <rect width="36" height="24" fill="#006A4E" />
        <circle cx="16.2" cy="12" r="7.2" fill="#F42A41" />
      </svg>
    );
  }

  if (normalized === "IN") {
    const spokes = Array.from({ length: 12 }, (_, idx) => {
      const angle = (idx * 30 * Math.PI) / 180;
      const x1 = 18 + Math.cos(angle) * 2.8;
      const y1 = 12 + Math.sin(angle) * 2.8;
      const x2 = 18 - Math.cos(angle) * 2.8;
      const y2 = 12 - Math.sin(angle) * 2.8;
      return (
        <line
          key={idx}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke="#000080"
          strokeWidth="0.4"
        />
      );
    });

    return (
      <svg
        viewBox="0 0 36 24"
        className={`inline-block shrink-0 rounded-[3px] overflow-hidden shadow-xs ring-1 ring-black/15 dark:ring-white/15 ${className}`}
        role="img"
        aria-label={title || "Flag of India"}
      >
        <rect width="36" height="8" y="0" fill="#FF9933" />
        <rect width="36" height="8" y="8" fill="#FFFFFF" />
        <rect width="36" height="8" y="16" fill="#138808" />
        <circle
          cx="18"
          cy="12"
          r="3.1"
          fill="none"
          stroke="#000080"
          strokeWidth="0.65"
        />
        {spokes}
        <circle cx="18" cy="12" r="0.6" fill="#000080" />
      </svg>
    );
  }

  if (normalized === "ZA") {
    return (
      <svg
        viewBox="0 0 36 24"
        className={`inline-block shrink-0 rounded-[3px] overflow-hidden shadow-xs ring-1 ring-black/15 dark:ring-white/15 ${className}`}
        role="img"
        aria-label={title || "Flag of South Africa"}
      >
        <rect width="36" height="12" y="0" fill="#E03C31" />
        <rect width="36" height="12" y="12" fill="#001489" />
        <path
          d="M0,0 L15.5,12 L0,24 M15.5,12 L36,12"
          stroke="#FFFFFF"
          strokeWidth="7.4"
          fill="none"
          strokeLinejoin="miter"
        />
        <path
          d="M0,0 L15.5,12 L0,24 M15.5,12 L36,12"
          stroke="#007749"
          strokeWidth="4.8"
          fill="none"
          strokeLinejoin="miter"
        />
        <polygon points="0,3.1 11.4,12 0,20.9" fill="#FFB81C" />
        <polygon points="0,5.5 8.3,12 0,18.5" fill="#000000" />
      </svg>
    );
  }

  if (normalized === "MX") {
    return (
      <svg
        viewBox="0 0 36 24"
        className={`inline-block shrink-0 rounded-[3px] overflow-hidden shadow-xs ring-1 ring-black/15 dark:ring-white/15 ${className}`}
        role="img"
        aria-label={title || "Flag of Mexico"}
      >
        <rect width="12" height="24" x="0" fill="#006847" />
        <rect width="12" height="24" x="12" fill="#FFFFFF" />
        <rect width="12" height="24" x="24" fill="#CE1126" />
        {/* Stylized Mexican Coat of Arms */}
        <path
          d="M14.7,13.6 C15.4,15.6 20.6,15.6 21.3,13.6"
          fill="none"
          stroke="#006847"
          strokeWidth="0.95"
          strokeLinecap="round"
        />
        <path
          d="M15.4,10.5 C16.3,9.2 17.5,9.0 18,9.8 C18.5,9.0 19.7,9.2 20.6,10.5 C19.9,11.8 19.1,12.6 18,13.3 C16.9,12.6 16.1,11.8 15.4,10.5 Z"
          fill="#8C5A2B"
        />
        <circle cx="18" cy="11.2" r="0.8" fill="#C9963B" />
      </svg>
    );
  }

  return null;
}
