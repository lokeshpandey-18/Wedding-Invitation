import React from 'react';

export default function AgniKundMotif({ className = "w-16 h-16", color = "#C5A15B" }) {
  return (
    <div className={`inline-flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Sacred Kund Layers (Steps) */}
        {/* Step 1 Base */}
        <polygon points="12,88 88,88 80,95 20,95" fill={color} />
        {/* Step 2 */}
        <polygon points="20,78 80,78 76,86 24,86" fill={color} opacity="0.9" />
        {/* Step 3 */}
        <polygon points="28,68 72,68 68,76 32,76" fill={color} opacity="0.8" />
        {/* Kund Rim */}
        <polygon points="34,60 66,60 62,67 38,67" fill={color} opacity="0.7" />

        {/* Inner Charcoal / Fire Bed */}
        <rect x="42" y="58" width="16" height="4" fill="#B63B2E" />

        {/* Sacred Agni (Flames) */}
        {/* Outer Flame (Orange/Gold) */}
        <path
          d="M50 15 C60 30 68 45 62 58 C56 48 54 42 50 35 C46 42 44 48 38 58 C32 45 40 30 50 15 Z"
          fill="#E07A28"
          opacity="0.9"
        />
        {/* Middle Flame (Vermilion / Red) */}
        <path
          d="M50 25 C56 36 62 48 58 58 C54 50 52 46 50 40 C48 46 46 50 42 58 C38 48 44 36 50 25 Z"
          fill="#B63B2E"
        />
        {/* Core Flame (Radiant Gold / Yellow) */}
        <path
          d="M50 36 C53 44 56 50 53 58 C51 54 50 50 50 46 C50 50 49 54 47 58 C44 50 47 44 50 36 Z"
          fill="#F5E6C8"
        />
      </svg>
    </div>
  );
}
