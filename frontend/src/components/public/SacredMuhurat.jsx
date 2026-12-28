import React from 'react';
import MandalaDivider from '../motifs/MandalaDivider';
import OmMotif from '../motifs/OmMotif';
import { Clock, Sun, Moon, Sparkles } from 'lucide-react';

export default function SacredMuhurat({ invitation, theme, t }) {
  const details = invitation?.weddingDetails || {};

  return (
    <section className="py-14 px-4 sm:px-6 relative">
      <div
        className="max-w-4xl mx-auto rounded-3xl p-6 sm:p-12 shadow-2xl relative overflow-hidden text-center"
        style={{
          background: `linear-gradient(145deg, #FFFDF9 0%, #F5ECDD 100%)`,
          border: `2px solid ${theme.secondary}`
        }}
      >
        <OmMotif className="w-16 h-16 mx-auto mb-2" color={theme.secondary} />

        <span className="text-xs font-cinzel uppercase font-semibold tracking-[0.25em] text-gold-antique">
          {t.auspiciousTimings}
        </span>

        <h2
          className="text-2xl sm:text-4xl font-playfair font-bold mt-1"
          style={{ color: theme.primary }}
        >
          {t.shubhVivahMuhurat}
        </h2>

        <MandalaDivider color={theme.secondary} className="my-4" />

        <p className="text-xs sm:text-sm font-poppins text-brown/80 max-w-lg mx-auto mb-8">
          {t.muhuratSubtitle}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 text-left">
          <div className="bg-white/85 p-5 rounded-2xl border border-gold/30 shadow-sm">
            <div className="flex items-center gap-2 mb-2 text-gold-antique">
              <Sun className="w-5 h-5 text-vermilion" />
              <h4 className="text-xs font-poppins font-bold tracking-wider text-brown">
                {t.muhuratTitle}
              </h4>
            </div>
            <p className="text-base font-playfair font-bold text-maroon" style={{ color: theme.primary }}>
              {details.muhurat || 'गोधूलि मुहूर्त (सायं ०६:४५ - ०७:३०)'}
            </p>
            <span className="text-[11px] font-poppins text-brown/65 mt-1 block">
              {t.muhuratNote}
            </span>
          </div>

          <div className="bg-white/85 p-5 rounded-2xl border border-gold/30 shadow-sm">
            <div className="flex items-center gap-2 mb-2 text-gold-antique">
              <Clock className="w-5 h-5 text-vermilion" />
              <h4 className="text-xs font-poppins font-bold tracking-wider text-brown">
                {t.pheraTitle}
              </h4>
            </div>
            <p className="text-base font-playfair font-bold text-maroon" style={{ color: theme.primary }}>
              {details.pheraTime || 'रात्रि ११:१५ बजे'}
            </p>
            <span className="text-[11px] font-poppins text-brown/65 mt-1 block">
              {t.pheraNote}
            </span>
          </div>

          {details.tithi && (
            <div className="bg-white/85 p-5 rounded-2xl border border-gold/30 shadow-sm">
              <div className="flex items-center gap-2 mb-2 text-gold-antique">
                <Moon className="w-5 h-5 text-vermilion" />
                <h4 className="text-xs font-poppins font-bold tracking-wider text-brown">
                  {t.tithiTitle}
                </h4>
              </div>
              <p className="text-base font-playfair font-bold text-maroon" style={{ color: theme.primary }}>
                {details.tithi}
              </p>
              <span className="text-[11px] font-poppins text-brown/65 mt-1 block">
                {t.tithiNote}
              </span>
            </div>
          )}

          {details.nakshatra && (
            <div className="bg-white/85 p-5 rounded-2xl border border-gold/30 shadow-sm sm:col-span-2 lg:col-span-3">
              <div className="flex items-center gap-2 mb-2 text-gold-antique">
                <Sparkles className="w-5 h-5 text-vermilion" />
                <h4 className="text-xs font-poppins font-bold tracking-wider text-brown">
                  {t.nakshatraTitle}
                </h4>
              </div>
              <p className="text-base font-playfair font-bold text-maroon" style={{ color: theme.primary }}>
                {details.nakshatra}
              </p>
              {details.religiousBlessing && (
                <p className="text-xs font-devanagari text-brown/75 mt-1">
                  "{details.religiousBlessing}"
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
