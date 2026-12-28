import React from 'react';

export default function MandalaDivider({ color = "#C5A15B", className = "my-6" }) {
  return (
    <div className={`flex items-center justify-center gap-3 w-full max-w-md mx-auto ${className}`}>
      {/* Left Ornamental Line */}
      <div className="flex-1 flex items-center">
        <div className="h-[1px] w-full" style={{ backgroundColor: color, opacity: 0.5 }} />
        <div className="w-1.5 h-1.5 rotate-45" style={{ backgroundColor: color }} />
      </div>

      {/* Center Motif (Lotus / Kalash inspired flourish) */}
      <svg width="40" height="24" viewBox="0 0 40 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="12" r="3" fill={color} />
        <path d="M20 2 C16 8 16 16 20 22 C24 16 24 8 20 2 Z" fill={color} opacity="0.8" />
        <path d="M20 12 C12 6 6 10 4 12 C6 14 12 18 20 12 Z" fill={color} opacity="0.6" />
        <path d="M20 12 C28 6 34 10 36 12 C34 14 28 18 20 12 Z" fill={color} opacity="0.6" />
      </svg>

      {/* Right Ornamental Line */}
      <div className="flex-1 flex items-center">
        <div className="w-1.5 h-1.5 rotate-45" style={{ backgroundColor: color }} />
        <div className="h-[1px] w-full" style={{ backgroundColor: color, opacity: 0.5 }} />
      </div>
    </div>
  );
}
