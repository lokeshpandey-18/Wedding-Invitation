import React from 'react';

export default function LotusMotif({ className = "w-16 h-16", color = "#C5A15B" }) {
  return (
    <div className={`inline-flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Center Petal */}
        <path
          d="M50 20 C42 38 44 58 50 72 C56 58 58 38 50 20 Z"
          fill={color}
        />
        {/* Inner Left Petal */}
        <path
          d="M50 72 C40 64 30 52 32 36 C42 42 48 56 50 72 Z"
          fill={color}
          opacity="0.85"
        />
        {/* Inner Right Petal */}
        <path
          d="M50 72 C60 64 70 52 68 36 C58 42 52 56 50 72 Z"
          fill={color}
          opacity="0.85"
        />
        {/* Outer Left Petal */}
        <path
          d="M50 72 C36 68 20 62 16 50 C26 50 40 62 50 72 Z"
          fill={color}
          opacity="0.7"
        />
        {/* Outer Right Petal */}
        <path
          d="M50 72 C64 68 80 62 84 50 C74 50 60 62 50 72 Z"
          fill={color}
          opacity="0.7"
        />
        {/* Lower Calyx Base Leaves */}
        <path
          d="M28 72 C36 78 44 76 50 74 C56 76 64 78 72 72 C62 82 38 82 28 72 Z"
          fill={color}
          opacity="0.9"
        />
      </svg>
    </div>
  );
}
