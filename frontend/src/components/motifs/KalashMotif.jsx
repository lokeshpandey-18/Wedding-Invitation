import React from 'react';

export default function KalashMotif({ className = "w-16 h-16", color = "#C5A15B" }) {
  return (
    <div className={`inline-flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Coconut top */}
        <circle cx="50" cy="24" r="12" fill={color} opacity="0.9" />
        <path d="M50 8 L50 14" stroke={color} strokeWidth="2" strokeLinecap="round" />

        {/* Mango Leaves radiating around coconut */}
        <path d="M50 30 Q30 20 22 28 Q32 38 46 36 Z" fill={color} opacity="0.75" />
        <path d="M50 30 Q70 20 78 28 Q68 38 54 36 Z" fill={color} opacity="0.75" />
        <path d="M50 30 Q40 12 36 22 Q42 32 48 34 Z" fill={color} opacity="0.85" />
        <path d="M50 30 Q60 12 64 22 Q58 32 52 34 Z" fill={color} opacity="0.85" />

        {/* Kalash Neck */}
        <path d="M34 38 C34 34 66 34 66 38 L68 45 C62 48 38 48 32 45 Z" fill={color} />

        {/* Sacred Pot (Ghada / Kumbha) Body */}
        <path
          d="M32 46 C18 56 22 78 35 84 C42 87 58 87 65 84 C78 78 82 56 68 46 Z"
          fill={color}
          opacity="0.95"
        />

        {/* Swastika / Sacred mark on Pot */}
        <path
          d="M50 56 L50 72 M42 64 L58 64 M50 56 L56 56 M50 72 L44 72 M42 64 L42 58 M58 64 L58 70"
          stroke="#FFF9EF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Pot Base */}
        <path d="M38 85 L62 85 L65 90 L35 90 Z" fill={color} />
      </svg>
    </div>
  );
}
