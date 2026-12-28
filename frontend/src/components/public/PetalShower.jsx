import React, { useMemo } from 'react';

export default function PetalShower({ enabled = true }) {
  if (!enabled) return null;

  // Generate 20 floating petals with varied trajectories
  const petals = useMemo(() => {
    return Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      left: Math.random() * 95 + '%',
      size: Math.floor(Math.random() * 12) + 12, // 12px to 24px
      duration: Math.random() * 8 + 8, // 8s to 16s
      delay: Math.random() * 6, // 0 to 6s
      isMarigold: i % 2 === 0, // Alternate marigold yellow and rose vermilion
      rotateStart: Math.random() * 360,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
      {petals.map((p) => (
        <div
          key={p.id}
          className="absolute animate-float opacity-75"
          style={{
            left: p.left,
            top: '-30px',
            animation: `fallAndSway ${p.duration}s linear infinite`,
            animationDelay: `${p.delay}s`,
            width: `${p.size}px`,
            height: `${p.size * 1.3}px`,
          }}
        >
          {p.isMarigold ? (
            // Marigold Golden Petal
            <svg viewBox="0 0 20 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
              <path
                d="M10 0 C18 6 20 18 10 28 C0 18 2 6 10 0 Z"
                fill="#E8A317"
                opacity="0.85"
              />
              <path
                d="M10 2 C15 7 16 16 10 24 C4 16 5 7 10 2 Z"
                fill="#F5E6C8"
                opacity="0.5"
              />
            </svg>
          ) : (
            // Rose Vermilion Petal
            <svg viewBox="0 0 20 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
              <path
                d="M10 0 C18 6 20 18 10 28 C0 18 2 6 10 0 Z"
                fill="#B63B2E"
                opacity="0.8"
              />
              <path
                d="M10 3 C14 8 15 16 10 23 C5 16 6 8 10 3 Z"
                fill="#E57373"
                opacity="0.4"
              />
            </svg>
          )}
        </div>
      ))}

      <style>{`
        @keyframes fallAndSway {
          0% {
            transform: translateY(-20px) rotate(0deg) translateX(0px);
            opacity: 0;
          }
          10% {
            opacity: 0.85;
          }
          50% {
            transform: translateY(50vh) rotate(180deg) translateX(35px);
          }
          90% {
            opacity: 0.8;
          }
          100% {
            transform: translateY(105vh) rotate(360deg) translateX(-20px);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
