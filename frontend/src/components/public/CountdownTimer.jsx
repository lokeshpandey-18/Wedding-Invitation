import React, { useState, useEffect } from 'react';
import MandalaDivider from '../motifs/MandalaDivider';
import DiyaMotif from '../motifs/DiyaMotif';
import { formatIndianDate } from '../../utils/translations';

export default function CountdownTimer({ invitation, theme, t, lang = 'hi' }) {
  const weddingDateStr = invitation?.weddingDetails?.date || '2026-12-12';
  const weddingTimeStr = invitation?.weddingDetails?.time || '19:00';

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPast: false,
  });

  useEffect(() => {
    const parseTime24 = (str) => {
      if (!str) return '19:00:00';
      const match = String(str).match(/(\d{1,2}):(\d{2})\s*(AM|PM)?/i);
      if (!match) return '19:00:00';
      let hours = parseInt(match[1], 10);
      const mins = match[2];
      const period = match[3]?.toUpperCase();
      if (period === 'PM' && hours < 12) hours += 12;
      if (period === 'AM' && hours === 12) hours = 0;
      return `${String(hours).padStart(2, '0')}:${mins}:00`;
    };

    const calculateTime = () => {
      const time24 = parseTime24(weddingTimeStr);
      const targetTime = new Date(`${weddingDateStr}T${time24}`).getTime();
      const now = new Date().getTime();
      const difference = targetTime - now;

      if (isNaN(targetTime) || difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isPast: !isNaN(targetTime) });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds, isPast: false });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [weddingDateStr, weddingTimeStr]);

  return (
    <section className="py-12 px-4 sm:px-6 relative">
      <div
        className="max-w-4xl mx-auto rounded-3xl p-6 sm:p-10 text-center relative overflow-hidden shadow-2xl"
        style={{
          background: `linear-gradient(145deg, ${theme.bannerBg} 0%, #240B11 100%)`,
          border: `2px solid ${theme.secondary}`
        }}
      >
        <DiyaMotif className="w-12 h-12 mx-auto mb-2" color={theme.secondary} />

        <h3 className="text-xl sm:text-2xl font-playfair font-bold text-ivory tracking-wide">
          {t.countdownTitle}
        </h3>

        <p className="text-xs sm:text-sm font-poppins text-gold-champagne tracking-wide mt-1">
          {formatIndianDate(weddingDateStr, lang)}
        </p>

        <MandalaDivider color={theme.secondary} className="my-4" />

        {timeLeft.isPast ? (
          <div className="py-6 px-4">
            <h4 className="text-2xl sm:text-3xl font-playfair font-bold text-gold animate-pulse">
              {t.auspiciousDayArrived}
            </h4>
            <p className="text-sm font-devanagari text-ivory mt-2">
              {t.countdownVedic}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-2 sm:gap-6 max-w-2xl mx-auto my-6">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 sm:p-5 border border-gold/30">
              <span className="block text-2xl sm:text-4xl md:text-5xl font-playfair font-bold text-gold">
                {String(timeLeft.days).padStart(2, '0')}
              </span>
              <span className="text-[11px] sm:text-xs font-poppins tracking-wider text-ivory/85 mt-1 block">
                {t.days}
              </span>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 sm:p-5 border border-gold/30">
              <span className="block text-2xl sm:text-4xl md:text-5xl font-playfair font-bold text-gold">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span className="text-[11px] sm:text-xs font-poppins tracking-wider text-ivory/85 mt-1 block">
                {t.hours}
              </span>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 sm:p-5 border border-gold/30">
              <span className="block text-2xl sm:text-4xl md:text-5xl font-playfair font-bold text-gold">
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
              <span className="text-[11px] sm:text-xs font-poppins tracking-wider text-ivory/85 mt-1 block">
                {t.minutes}
              </span>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 sm:p-5 border border-gold/30">
              <span className="block text-2xl sm:text-4xl md:text-5xl font-playfair font-bold text-gold-champagne">
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
              <span className="text-[11px] sm:text-xs font-poppins tracking-wider text-ivory/85 mt-1 block">
                {t.seconds}
              </span>
            </div>
          </div>
        )}

        <p className="text-xs font-poppins text-ivory/75 tracking-wide">
          {t.awaitingBlessings}
        </p>
      </div>
    </section>
  );
}
