import React, { useState, useEffect } from 'react';
import MandalaDivider from '../motifs/MandalaDivider';
import DiyaMotif from '../motifs/DiyaMotif';
import { Clock } from 'lucide-react';
import { formatIndianDate } from '../../utils/translations';

export default function CountdownTimer({ invitation, theme, t, lang = 'hi' }) {
  const weddingDateStr = invitation?.weddingDetails?.date || '2027-01-28';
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
      // Use IST (+05:30) so all wedding guests see identical exact countdown
      const targetTime = new Date(`${weddingDateStr}T${time24}+05:30`).getTime();
      const now = Date.now();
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

  const timeUnits = [
    { value: timeLeft.days, label: t.days, accent: false },
    { value: timeLeft.hours, label: t.hours, accent: false },
    { value: timeLeft.minutes, label: t.minutes, accent: false },
    { value: timeLeft.seconds, label: t.seconds, accent: true },
  ];

  return (
    <section className="py-10 sm:py-12 px-3 sm:px-6 relative">
      <div
        className="max-w-4xl mx-auto rounded-3xl p-5 sm:p-10 text-center relative overflow-hidden shadow-2xl"
        style={{
          background: `linear-gradient(145deg, ${theme.bannerBg || theme.primary} 0%, #240B11 100%)`,
          border: `2px solid ${theme.secondary}`
        }}
      >
        {/* Subtle Inner Royal Border */}
        <div className="absolute inset-2 sm:inset-3 border border-gold/25 rounded-2xl pointer-events-none" />

        <div className="relative z-10">
          <DiyaMotif className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-2" color={theme.secondary} />

          <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-cinzel font-semibold uppercase tracking-[0.22em] text-gold-champagne/90 mb-1">
            <Clock className="w-3.5 h-3.5 text-gold" />
            <span>{t.countdownEyebrow}</span>
          </div>

          <h3 className="text-xl sm:text-3xl font-playfair font-bold text-ivory tracking-wide">
            {t.countdownTitle}
          </h3>

          <p className="text-xs sm:text-sm font-poppins font-medium text-gold-champagne tracking-wide mt-1">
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
            <div className="grid grid-cols-4 gap-2 sm:gap-5 max-w-2xl mx-auto my-5 sm:my-6">
              {timeUnits.map((unit) => (
                <div
                  key={unit.label}
                  className="bg-white/10 backdrop-blur-md rounded-2xl py-3 px-1.5 sm:p-5 border border-gold/35 shadow-inner flex flex-col items-center justify-center"
                >
                  <span
                    className={`block text-2xl sm:text-4xl md:text-5xl font-playfair font-bold tabular-nums leading-none ${
                      unit.accent ? 'text-gold-champagne' : 'text-gold'
                    }`}
                  >
                    {String(unit.value).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] sm:text-xs font-poppins font-medium tracking-wider text-ivory/90 mt-1.5 sm:mt-2 block">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          <p className="text-[11px] sm:text-xs font-poppins text-ivory/80 tracking-wide">
            {t.awaitingBlessings}
          </p>
        </div>
      </div>
    </section>
  );
}
