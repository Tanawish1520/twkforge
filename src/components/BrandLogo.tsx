import React from 'react';

interface BrandLogoProps {
  size?: number; // Size of the icon
  showText?: boolean;
  className?: string;
  variant?: 'default' | 'white' | 'dark';
}

export default function BrandLogo({
  size = 40,
  showText = true,
  className = '',
  variant = 'default'
}: BrandLogoProps) {
  // SVG Icon representing the high-fidelity custom TWK geometric monogram.
  // Designed with absolute mathematical precision based on the provided corporate identity.
  const renderIcon = () => {
    // Unique IDs for gradients to prevent any potential cache/render collision in the DOM
    const blueGradId = `twk-blue-grad-${variant}`;
    const darkGradId = `twk-dark-grad-${variant}`;

    // Select color values based on the theme variant
    const darkColor = variant === 'white' 
      ? '#FFFFFF' 
      : variant === 'dark' 
        ? '#0F172A' 
        : `url(#${darkGradId})`;

    const blueColor = variant === 'white'
      ? 'rgba(255, 255, 255, 0.95)'
      : variant === 'dark'
        ? '#2563EB'
        : `url(#${blueGradId})`;

    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-all duration-300 group-hover:scale-105"
      >
        <defs>
          {/* Blue Gradient: Electric Blue to Cyan, matching the modern digital look of the image */}
          <linearGradient id={blueGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2563EB" /> {/* Royal Blue */}
            <stop offset="50%" stopColor="#1D4ED8" /> {/* Indigo-ish Blue */}
            <stop offset="100%" stopColor="#00D2FF" /> {/* Electric Cyan */}
          </linearGradient>

          {/* Dark Gradient: High-contrast Dark Navy to Charcoal for deep premium weight */}
          <linearGradient id={darkGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0F172A" /> {/* Dark Slate */}
            <stop offset="100%" stopColor="#1E293B" /> {/* Deep Slate */}
          </linearGradient>
        </defs>

        {/* 1. Letter "T" - Top Bar (Dark Navy) */}
        <path
          d="M 11.5,24 L 52.5,24 L 48.5,32 L 15.5,32 Z"
          fill={darkColor}
          className="transition-all duration-300"
        />

        {/* 2. Letter "T" - Vertical Stem (Dark Navy) */}
        <path
          d="M 30,32 H 35 V 49 H 30 Z"
          fill={darkColor}
          className="transition-all duration-300"
        />

        {/* 3. Letter "K" - Top Slash (Electric Blue gradient, parallel to T-bar) */}
        <path
          d="M 55.5,24 L 67.5,24 L 60.5,32 L 51.5,32 Z"
          fill={blueColor}
          className="transition-all duration-300"
        />

        {/* 4. Letter "W" - Left Diagonal (Electric Blue gradient) */}
        <path
          d="M 14.5,36 L 20.5,36 L 27.5,59 L 21.5,66 Z"
          fill={blueColor}
          className="transition-all duration-300"
        />

        {/* 5. Letter "W" - Middle Diagonal (Electric Blue gradient) */}
        <path
          d="M 21.5,66 L 31.5,44 H 37.5 L 27.5,66 Z"
          fill={blueColor}
          className="transition-all duration-300"
        />

        {/* 6. Letter "W" - Right/Bottom Diagonal pointing to the central sharp tip */}
        <path
          d="M 27.5,66 L 40.5,84 L 40.5,52 L 34.5,44 Z"
          fill={blueColor}
          className="transition-all duration-300"
        />

        {/* 7. Letter "K" - Lower component (Dark Navy) */}
        {/* Stem of K */}
        <path
          d="M 43.5,45 H 48.5 V 72 H 43.5 Z"
          fill={darkColor}
          className="transition-all duration-300"
        />
        {/* Diagonal lower-right leg of K */}
        <path
          d="M 47,52 L 61.5,72 H 54.5 L 43.5,58 Z"
          fill={darkColor}
          className="transition-all duration-300"
        />
      </svg>
    );
  };

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      {/* Icon portion */}
      <div className="relative flex items-center justify-center">
        {renderIcon()}
        {/* Subtle background bloom for the premium technology company look */}
        {variant === 'default' && (
          <div className="absolute -inset-1.5 bg-gradient-to-tr from-blue-600 to-cyan-500 rounded-full blur opacity-15 group-hover:opacity-30 transition-opacity duration-300 -z-10"></div>
        )}
      </div>

      {/* Brand Typography Wordmark (Premium geometric stacked layout matching the image) */}
      {showText && (
        <div className="flex flex-col justify-center select-none text-left leading-none">
          {/* TWK - Thick, bold, geometric modern navy/white */}
          <span className={`font-sans font-extrabold tracking-[0.1em] text-lg sm:text-xl leading-none transition-colors duration-300 ${
            variant === 'white' 
              ? 'text-white' 
              : variant === 'dark' 
                ? 'text-[#0F172A]' 
                : 'text-[#0F172A] dark:text-white'
          }`}>
            TWK
          </span>
          {/* FORGE - Sleek, wide tracking electric blue */}
          <span className={`font-sans font-semibold tracking-[0.25em] text-[0.65rem] sm:text-[0.7rem] mt-0.5 uppercase transition-colors duration-300 ${
            variant === 'white'
              ? 'text-white/90'
              : variant === 'dark'
                ? 'text-blue-600'
                : 'text-blue-600 dark:text-cyan-400'
          }`}>
            FORGE
          </span>
        </div>
      )}
    </div>
  );
}

