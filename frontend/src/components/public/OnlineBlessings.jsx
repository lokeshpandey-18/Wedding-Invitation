import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import MandalaDivider from '../motifs/MandalaDivider';
import LotusMotif from '../motifs/LotusMotif';
import { Heart, Sparkles } from 'lucide-react';

export default function OnlineBlessings({ invitation, initialBlessingCount = 0, theme, t }) {
  const storageKey = `ashirwaad_sent_${invitation?._id || 'wedding'}`;
  const [count, setCount] = useState(initialBlessingCount);
  const [sent, setSent] = useState(() => {
    try {
      return localStorage.getItem(storageKey) === 'true';
    } catch {
      return false;
    }
  });
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    setCount(initialBlessingCount || 0);
  }, [initialBlessingCount]);

  const handleAshirwaadClick = async () => {
    // Heart pop + confetti burst like Instagram Like
    setAnimating(true);
    setTimeout(() => setAnimating(false), 500);

    confetti({
      particleCount: 45,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#E8A317', '#B63B2E', '#C5A15B', '#FFF9EF', '#E07A28']
    });

    if (sent) return;

    // Optimistic update
    setSent(true);
    setCount(prev => prev + 1);
    try {
      localStorage.setItem(storageKey, 'true');
    } catch {}

    try {
      const endpoint = invitation?.slug
        ? `/api/public/invite/${invitation.slug}/blessings/like`
        : '/api/public/blessings/like';

      const res = await fetch(endpoint, { method: 'POST' });
      const data = await res.json();
      if (res.ok && data.success && typeof data.blessingCount === 'number') {
        setCount(data.blessingCount);
      }
    } catch (err) {
      console.error('Ashirwaad tap error:', err);
    }
  };

  return (
    <section id="blessings-section" className="py-16 px-4 sm:px-6 relative">
      <div className="max-w-2xl mx-auto text-center">
        <span className="text-xs font-cinzel uppercase font-semibold tracking-[0.25em] text-gold-antique">
          {t.yourPresence}
        </span>
        <h2
          className="text-2xl sm:text-4xl font-playfair font-bold mt-1"
          style={{ color: theme.primary }}
        >
          {t.blessingsTitle}
        </h2>
        <p className="text-xs sm:text-sm font-poppins text-brown/75 max-w-md mx-auto mt-2">
          {t.blessingsSubtitle}
        </p>
        <MandalaDivider color={theme.secondary} className="my-4" />

        {/* Simple Instagram-Like 1-Tap Ashirwaad Card */}
        <div className="mt-6 bg-white/95 rounded-3xl p-8 sm:p-10 shadow-royal border-2 border-gold/40 flex flex-col items-center space-y-5">
          <LotusMotif className="w-12 h-12" color={theme.secondary} />

          {/* Instagram-style Heart / Ashirwaad Button */}
          <button
            type="button"
            onClick={handleAshirwaadClick}
            className={`group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-sm sm:text-base font-poppins font-bold transition-all duration-300 shadow-lg hover:scale-105 active:scale-95 ${
              animating ? 'scale-110' : ''
            } ${
              sent
                ? 'bg-gradient-to-r from-vermilion to-maroon text-ivory border-2 border-gold shadow-gold-glow'
                : 'bg-ivory text-maroon border-2 border-gold hover:bg-gold/15'
            }`}
          >
            <Heart
              className={`w-6 h-6 transition-transform duration-300 ${
                animating ? 'scale-125' : 'group-hover:scale-110'
              } ${
                sent ? 'text-white fill-white' : 'text-vermilion fill-vermilion/20'
              }`}
            />
            <span>{sent ? t.ashirwaadSentBtn : t.tapAshirwaadBtn}</span>
            <Sparkles className={`w-4 h-4 ${sent ? 'text-gold-light' : 'text-gold-antique'}`} />
          </button>

          {/* Live Ashirwaad Counter */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-ivory/90 border border-gold/40">
            <Heart className="w-4 h-4 text-vermilion fill-vermilion" />
            <span className="text-lg font-playfair font-bold text-maroon" style={{ color: theme.primary }}>
              {count}
            </span>
            <span className="text-xs font-cinzel font-semibold uppercase tracking-wider text-brown/80">
              {t.ashirwaadCountLabel}
            </span>
          </div>

          {sent && (
            <p className="text-xs sm:text-sm font-poppins font-semibold text-emerald-700 animate-fade-in">
              {t.ashirwaadSentNote}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
