import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import GaneshaMotif from '../motifs/GaneshaMotif';
import MandalaDivider from '../motifs/MandalaDivider';
import CornerOrnaments from '../motifs/CornerOrnaments';
import { MailOpen, Sparkles } from 'lucide-react';
import { formatIndianDate, localizeText } from '../../utils/translations';

export default function OpeningCard({
  invitation,
  onOpen,
  theme,
  t,
  lang = 'hi'
}) {
  const [isOpening, setIsOpening] = useState(false);

  const groomName = localizeText(invitation?.groom?.name || 'Amit', lang);
  const brideName = localizeText(invitation?.bride?.name || 'Anjani', lang);
  const shloka = `${t.shreeAdinath} • ${t.shreeSundha}`;
  const openingSubtitle = t.openingSubtitleDefault;

  const handleOpenClick = () => {
    setIsOpening(true);

    confetti({
      particleCount: 55,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#E8A317', '#B63B2E', '#C5A15B', '#FFF9EF', '#E07A28']
    });

    setTimeout(() => {
      onOpen();
    }, 650);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-700 ${
        isOpening ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'
      }`}
      style={{
        backgroundColor: theme.bg,
        backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(197, 161, 91, 0.08) 0%, transparent 80%)'
      }}
    >
      <div className="relative w-full max-w-lg mx-auto bg-ivory rounded-2xl p-6 sm:p-10 shadow-2xl border-2 border-gold/60 text-center overflow-hidden">
        <div className="absolute inset-2 sm:inset-3 border border-gold/40 rounded-xl pointer-events-none" />
        <CornerOrnaments color={theme.secondary} />

        {/* Lord Ganesha Motif */}
        <div className="relative z-10 pt-4 pb-2">
          <GaneshaMotif className="w-20 h-20 sm:w-24 sm:h-24 mx-auto" color={theme.secondary} />

          <h2
            className="text-base sm:text-lg font-devanagari font-bold tracking-wider mt-2"
            style={{ color: theme.primary }}
          >
            || {openingSubtitle} ||
          </h2>

          <p
            className="text-xs sm:text-sm font-cormorant italic max-w-xs sm:max-w-sm mx-auto mt-2 leading-relaxed opacity-90 px-2"
            style={{ color: theme.textDark }}
          >
            {shloka}
          </p>
        </div>

        <MandalaDivider color={theme.secondary} className="my-4" />

        {/* Wedding Invitation Title */}
        <div className="relative z-10 space-y-2">
          <p className="text-xs sm:text-sm font-cinzel font-bold uppercase tracking-[0.25em] text-gold-antique">
            {t.openingTitleDefault}
          </p>

          <h1
            className="text-2xl sm:text-4xl font-playfair font-bold tracking-wide leading-snug"
            style={{ color: theme.primary }}
          >
            {groomName}
            <span className="block text-xl sm:text-2xl font-devanagari text-gold my-1 font-semibold">
              {t.wedsWord}
            </span>
            {brideName}
          </h1>

          {invitation?.weddingDetails?.date && (
            <p className="text-sm font-poppins tracking-wide text-brown/80 pt-1">
              {formatIndianDate(invitation.weddingDetails.date, lang)}
            </p>
          )}
        </div>

        {/* Open Invitation CTA Button */}
        <div className="relative z-10 mt-8 mb-3">
          <button
            onClick={handleOpenClick}
            className="group relative inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-full text-sm sm:text-base font-cinzel font-bold tracking-widest uppercase text-ivory transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-gold-glow active:translate-y-0"
            style={{
              background: `linear-gradient(135deg, ${theme.primary} 0%, #42121F 100%)`,
              border: `1.5px solid ${theme.secondary}`
            }}
          >
            <MailOpen className="w-5 h-5 text-gold group-hover:scale-110 transition-transform" />
            <span>{t.openInvitationBtn}</span>
            <Sparkles className="w-4 h-4 text-gold-champagne animate-pulse" />
          </button>
        </div>

        <p className="text-xs font-poppins text-brown/60">
          {t.openHint}
        </p>
      </div>
    </div>
  );
}
