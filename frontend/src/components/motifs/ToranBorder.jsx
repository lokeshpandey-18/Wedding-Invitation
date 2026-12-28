import React from 'react';

export default function ToranBorder({ color = "#C5A15B" }) {
  return (
    <div className="w-full overflow-hidden leading-none select-none pointer-events-none py-1 flex items-center justify-center">
      <svg
        viewBox="0 0 1200 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-5xl h-8 opacity-85"
        preserveAspectRatio="none"
      >
        {/* Top Gold String */}
        <line x1="0" y1="6" x2="1200" y2="6" stroke={color} strokeWidth="2.5" />

        {/* Repeating Toran Arches, Mango Leaves & Marigolds */}
        {Array.from({ length: 24 }).map((_, i) => {
          const x = i * 50 + 25;
          return (
            <g key={i}>
              {/* Marigold Drop Ball */}
              <circle cx={x} cy="6" r="3.5" fill="#E8A317" stroke={color} strokeWidth="1" />
              {/* Hanging leaf triangle */}
              <path
                d={`M${x - 18} 6 Q${x} 26 ${x} 32 Q${x} 26 ${x + 18} 6 Z`}
                fill={color}
                opacity="0.8"
              />
              {/* Leaf center vein */}
              <line x1={x} y1="6" x2={x} y2="30" stroke="#FFF9EF" strokeWidth="1" opacity="0.6" />
              {/* Lower Marigold / Bell bead */}
              <circle cx={x} cy="34" r="2.5" fill="#B63B2E" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
