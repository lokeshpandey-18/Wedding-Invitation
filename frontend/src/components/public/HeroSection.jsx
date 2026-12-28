import React from 'react';
import GaneshaMotif from '../motifs/GaneshaMotif';
import ToranBorder from '../motifs/ToranBorder';
import MandalaDivider from '../motifs/MandalaDivider';
import ScratchDateCard from './ScratchDateCard';
import { MapPin, Heart } from 'lucide-react';
import { localizeText } from '../../utils/translations';

export default function HeroSection({ invitation, theme, t, lang = 'hi' }) {
  const brideName = localizeText(invitation?.bride?.name || 'Anjani', lang);
  const groomName = localizeText(invitation?.groom?.name || 'Amit', lang);

  const venueName = invitation?.weddingDetails?.venueName || 'Nector Marriage Hall';
  const locationParts = [
    invitation?.weddingDetails?.venueAddress || 'Belwa Dari',
    invitation?.weddingDetails?.city || 'Basti',
    invitation?.weddingDetails?.state || 'Uttar Pradesh'
  ]
    .filter(Boolean)
    .map((part) => localizeText(part, lang));
  const fullLocation = locationParts.join(', ');
  const couplePhoto = invitation?.couplePhoto || invitation?.heroImage || '/images/couple-enhanced.jpg';
  const coupleWebp = couplePhoto.startsWith('/images/') && couplePhoto.endsWith('.jpg')
    ? couplePhoto.replace(/\.jpg$/i, '.webp')
    : null;
  const frame = invitation?.couplePhotoFrame || { x: 50, y: 20, zoom: 1 };

  const groomMother = localizeText(invitation?.groom?.mother || 'Usha Devi', lang);
  const groomFather = localizeText(invitation?.groom?.father || 'Late Radhey Shyam', lang);
  const brideMother = localizeText(invitation?.bride?.mother || 'Guddi Devi', lang);
  const brideFather = localizeText(invitation?.bride?.father || 'Late Munna Lal', lang);

  return (
    <section className="relative pt-6 pb-12 px-4 sm:px-6 overflow-hidden">
      <ToranBorder color={theme.secondary} />

      <div className="max-w-4xl mx-auto text-center mt-4">
        <div className="inline-block mx-auto mb-2">
          <GaneshaMotif className="w-20 h-20 sm:w-24 sm:h-24" color={theme.secondary} />
          <p
            className="text-xs sm:text-sm font-cinzel font-bold tracking-wider mt-1"
            style={{ color: theme.secondary }}
          >
            {t.shreeGaneshayNamah}
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 mt-4 mb-2">
          <div className="w-12 h-[1px] bg-gold/60" />
          <span className="text-xs sm:text-sm font-cinzel uppercase font-semibold tracking-[0.25em] text-brown/80">
            {t.weCordiallyInvite}
          </span>
          <div className="w-12 h-[1px] bg-gold/60" />
        </div>

        <p className="text-xl sm:text-2xl font-greatvibes text-gold-antique mt-1">
          {t.weddingOf}
        </p>

        <h1 className="mt-1 text-3xl sm:text-5xl md:text-6xl font-playfair font-bold tracking-tight leading-tight">
          <span style={{ color: theme.primary }}>{groomName}</span>
          <span
            className={`inline-block mx-2 sm:mx-3 text-gold ${
              lang === 'hi'
                ? 'text-2xl sm:text-4xl font-devanagari font-semibold'
                : 'text-3xl sm:text-5xl font-greatvibes font-normal'
            }`}
          >
            {t.wedsWord}
          </span>
          <span style={{ color: theme.primary }}>{brideName}</span>
        </h1>

        <p className="mt-3 text-xs sm:text-sm font-poppins text-brown/85 max-w-2xl mx-auto leading-relaxed">
          ({t.sonOfShort} {groomMother} &amp; {groomFather}) &amp; ({t.daughterOfShort} {brideMother} &amp; {brideFather})
        </p>

        <MandalaDivider color={theme.secondary} className="my-5" />

        {/* Interactive Scratch-to-Reveal Wedding Date Card FIRST */}
        <ScratchDateCard
          dateStr={invitation?.weddingDetails?.date}
          timeStr={invitation?.weddingDetails?.time}
          theme={theme}
          t={t}
          lang={lang}
        />

        <div className="relative max-w-lg mx-auto my-8">
          <div
            className="p-3 sm:p-4 rounded-3xl shadow-2xl transition-transform duration-500 hover:scale-[1.01]"
            style={{
              background: `linear-gradient(135deg, ${theme.secondary}40, ${theme.primary}20, ${theme.secondary}50)`,
              border: `2px solid ${theme.secondary}`
            }}
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-maroon/20">
              <picture>
                {coupleWebp && <source srcSet={coupleWebp} type="image/webp" />}
                <img
                  src={couplePhoto}
                  alt={`${groomName} - ${brideName}`}
                  width={900}
                  height={675}
                  className="w-full h-full object-cover transition-transform duration-300"
                  style={{
                    objectPosition: `${frame.x ?? 50}% ${frame.y ?? 20}%`,
                    transform: `scale(${frame.zoom ?? 1})`
                  }}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
              </picture>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-ivory text-xs sm:text-sm font-cinzel">
                <span className="flex items-center gap-1.5 drop-shadow-md">
                  <Heart className="w-3.5 h-3.5 text-vermilion fill-vermilion" />
                  {t.twoSoulsBond}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
          <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/85 border border-gold/40 shadow-sm backdrop-blur-sm">
            <MapPin className="w-4 h-4 text-vermilion" />
            <span className="text-xs sm:text-sm font-poppins font-semibold text-brown">
              {localizeText(venueName, lang)}{fullLocation ? `, ${fullLocation}` : ''}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
