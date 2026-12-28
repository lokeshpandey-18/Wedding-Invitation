import React from 'react';

export default function DiyaMotif({ className = "w-16 h-16", color = "#C5A15B" }) {
  return (
    <div className={`inline-flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Flame Glow */}
        <ellipse cx="50" cy="30" rx="14" ry="20" fill="#F5E6C8" opacity="0.4" />

        {/* Diya Flame Outer */}
        <path
          d="M50 14 C58 24 62 34 58 42 C54 38 52 32 50 26 C48 32 46 38 42 42 C38 34 42 24 50 14 Z"
          fill="#E07A28"
        />
        {/* Diya Flame Inner */}
        <path
          d="M50 22 C54 28 56 34 54 40 C52 36 50 32 50 28 C50 32 48 36 46 40 C44 34 46 28 50 22 Z"
          fill="#FFF9EF"
        />

        {/* Diya Clay / Brass Bowl */}
        <path
          d="M16 48 C20 44 80 44 84 48 C88 66 74 76 50 76 C26 76 12 66 16 48 Z"
          fill={color}
        />
        {/* Diya Rim */}
        <path
          d="M16 48 C24 54 76 54 84 48 C76 45 24 45 16 48 Z"
          fill={color}
          opacity="0.8"
        />
        {/* Base Stand */}
        <path
          d="M40 76 L60 76 L66 84 L34 84 Z"
          fill={color}
          opacity="0.9"
        />
      </svg>
    </div>
  );
}
