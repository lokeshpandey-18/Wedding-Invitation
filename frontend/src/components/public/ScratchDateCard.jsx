import React, { useRef, useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { Calendar } from 'lucide-react';
import { formatIndianDate, localizeText } from '../../utils/translations';

export default function ScratchDateCard({ dateStr, timeStr, theme, t, lang = 'hi' }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const isDrawingRef = useRef(false);
  const [revealed, setRevealed] = useState(false);

  const formattedDate = formatIndianDate(dateStr);
  const localizedTime = localizeText(timeStr, lang);

  // Paint shimmering antique gold scratch foil on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || revealed) return;

    const rect = container.getBoundingClientRect();
    const width = Math.max(rect.width, 280);
    const height = Math.max(rect.height, 110);

    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Gold metallic gradient background
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#B38B42');
    grad.addColorStop(0.35, '#DCC38A');
    grad.addColorStop(0.65, '#C5A15B');
    grad.addColorStop(1, '#A47B33');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle decorative border
    ctx.strokeStyle = 'rgba(255, 249, 239, 0.55)';
    ctx.lineWidth = 2;
    ctx.strokeRect(6, 6, width - 12, height - 12);

    // Decorative diagonal shimmer lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 8;
    for (let x = -height; x < width + height; x += 28) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + height, height);
      ctx.stroke();
    }

    // Prompt text on gold foil in active language
    ctx.fillStyle = '#42121F';
    ctx.font = lang === 'hi' ? 'bold 14px "Noto Sans Devanagari", Poppins, sans-serif' : 'bold 14px Cinzel, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      t?.scratchHeadline || (lang === 'hi' ? '✨ शुभ तिथि देखने हेतु स्क्रैच करें ✨' : '✨ SCRATCH HERE TO REVEAL DATE ✨'),
      width / 2,
      height / 2
    );
  }, [revealed, lang, t]);

  const checkRevealProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    let transparentPixels = 0;
    const step = 16; // sample every 4th pixel for speed

    for (let i = 3; i < pixels.length; i += step) {
      if (pixels[i] === 0) transparentPixels++;
    }

    const totalSampled = pixels.length / step;
    if (transparentPixels / totalSampled > 0.36) {
      triggerReveal();
    }
  };

  const triggerReveal = () => {
    if (revealed) return;
    setRevealed(true);
    confetti({
      particleCount: 55,
      spread: 75,
      origin: { y: 0.55 },
      colors: ['#E8A317', '#B63B2E', '#C5A15B', '#FFF9EF', '#E07A28']
    });
  };

  const scratchAt = (clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();
  };

  return (
    <div className="max-w-md mx-auto mt-6">
      <div
        ref={containerRef}
        className="relative rounded-2xl overflow-hidden shadow-royal border-2 bg-white/95 select-none min-h-[116px] flex flex-col items-center justify-center p-4"
        style={{ borderColor: theme.secondary }}
      >
        {/* Revealed Date Layer Underneath */}
        <div className="text-center space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-cinzel font-bold uppercase tracking-widest text-vermilion">
            <Calendar className="w-3.5 h-3.5" />
            <span>{t?.saveTheDate || (lang === 'hi' ? 'शुभ विवाह तिथि' : 'Save The Auspicious Date')}</span>
          </div>
          <p
            className="text-lg sm:text-xl font-playfair font-bold"
            style={{ color: theme.primary }}
          >
            {formattedDate}
          </p>
          {(localizedTime || t?.weddingDayTimeFallback) && (
            <p className="text-xs font-poppins font-medium text-brown/80">
              {localizedTime || t?.weddingDayTimeFallback}
            </p>
          )}
        </div>

        {/* Scratchable Gold Foil Canvas Overlay */}
        {!revealed && (
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full cursor-pointer touch-none z-10"
            onMouseDown={(e) => {
              isDrawingRef.current = true;
              scratchAt(e.clientX, e.clientY);
            }}
            onMouseMove={(e) => {
              if (!isDrawingRef.current) return;
              scratchAt(e.clientX, e.clientY);
            }}
            onMouseUp={() => {
              isDrawingRef.current = false;
              checkRevealProgress();
            }}
            onMouseLeave={() => {
              if (isDrawingRef.current) {
                isDrawingRef.current = false;
                checkRevealProgress();
              }
            }}
            onTouchStart={(e) => {
              isDrawingRef.current = true;
              const touch = e.touches[0];
              if (touch) scratchAt(touch.clientX, touch.clientY);
            }}
            onTouchMove={(e) => {
              if (!isDrawingRef.current) return;
              const touch = e.touches[0];
              if (touch) scratchAt(touch.clientX, touch.clientY);
            }}
            onTouchEnd={() => {
              isDrawingRef.current = false;
              checkRevealProgress();
            }}
          />
        )}
      </div>
    </div>
  );
}
