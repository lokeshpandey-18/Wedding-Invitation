import React from 'react';

export default function CornerOrnaments({ color = "#C5A15B" }) {
  return (
    <>
      {/* Top Left */}
      <div className="absolute top-2 left-2 w-8 h-8 pointer-events-none select-none">
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path d="M4 36 L4 4 L36 4" stroke={color} strokeWidth="2.5" />
          <path d="M8 28 L8 8 L28 8" stroke={color} strokeWidth="1.2" opacity="0.7" />
          <circle cx="14" cy="14" r="2.5" fill={color} />
          <path d="M4 4 L14 14" stroke={color} strokeWidth="1.5" />
        </svg>
      </div>

      {/* Top Right */}
      <div className="absolute top-2 right-2 w-8 h-8 pointer-events-none select-none">
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full rotate-90">
          <path d="M4 36 L4 4 L36 4" stroke={color} strokeWidth="2.5" />
          <path d="M8 28 L8 8 L28 8" stroke={color} strokeWidth="1.2" opacity="0.7" />
          <circle cx="14" cy="14" r="2.5" fill={color} />
          <path d="M4 4 L14 14" stroke={color} strokeWidth="1.5" />
        </svg>
      </div>

      {/* Bottom Left */}
      <div className="absolute bottom-2 left-2 w-8 h-8 pointer-events-none select-none">
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full -rotate-90">
          <path d="M4 36 L4 4 L36 4" stroke={color} strokeWidth="2.5" />
          <path d="M8 28 L8 8 L28 8" stroke={color} strokeWidth="1.2" opacity="0.7" />
          <circle cx="14" cy="14" r="2.5" fill={color} />
          <path d="M4 4 L14 14" stroke={color} strokeWidth="1.5" />
        </svg>
      </div>

      {/* Bottom Right */}
      <div className="absolute bottom-2 right-2 w-8 h-8 pointer-events-none select-none">
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full rotate-180">
          <path d="M4 36 L4 4 L36 4" stroke={color} strokeWidth="2.5" />
          <path d="M8 28 L8 8 L28 8" stroke={color} strokeWidth="1.2" opacity="0.7" />
          <circle cx="14" cy="14" r="2.5" fill={color} />
          <path d="M4 4 L14 14" stroke={color} strokeWidth="1.5" />
        </svg>
      </div>
    </>
  );
}
