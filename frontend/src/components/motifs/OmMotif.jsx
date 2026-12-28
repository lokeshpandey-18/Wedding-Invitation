import React from 'react';

export default function OmMotif({ className = "w-16 h-16", color = "#C5A15B" }) {
  return (
    <div className={`inline-flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Om Symbol ॐ */}
        {/* Upper Left Curve */}
        <path
          d="M26 38 C28 26 42 22 50 30 C56 36 50 48 42 48"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
        {/* Lower Left Curve and tail */}
        <path
          d="M42 48 C50 48 56 56 54 66 C50 78 30 78 24 66 C20 58 24 52 28 52"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
        {/* Sweeping Center Arch to right */}
        <path
          d="M45 46 C52 46 64 50 68 62 C72 74 66 84 56 86"
          stroke={color}
          strokeWidth="5.5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Crescent (Chandra) at top right */}
        <path
          d="M60 22 C66 30 76 30 82 22"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
        {/* Bindu (Dot) above crescent */}
        <circle cx="71" cy="14" r="3.5" fill={color} />
      </svg>
    </div>
  );
}
