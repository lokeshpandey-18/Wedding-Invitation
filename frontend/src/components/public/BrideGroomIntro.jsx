import React from 'react';
import MandalaDivider from '../motifs/MandalaDivider';
import LotusMotif from '../motifs/LotusMotif';
import { localizeText } from '../../utils/translations';

export default function BrideGroomIntro({ invitation, theme, t, lang = 'hi' }) {
  const bride = invitation?.bride || {};
  const groom = invitation?.groom || {};

  // Default to face/top focus (50% 15%) so faces never get cropped
  const groomFrame = groom.photoFrame || { x: 50, y: 15, zoom: 1 };
  const brideFrame = bride.photoFrame || { x: 50, y: 15, zoom: 1 };
  const groomPhoto = groom.photo || '/images/groom-enhanced.jpg';
  const bridePhoto = bride.photo || '/images/bride-enhanced.jpg';
  const toWebp = (url) => (url && url.startsWith('/images/') && url.endsWith('.jpg') ? url.replace(/\.jpg$/i, '.webp') : null);
  const groomWebp = toWebp(groomPhoto);
  const brideWebp = toWebp(bridePhoto);

  return (
    <section className="py-10 sm:py-14 px-3 sm:px-6 relative">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8 sm:mb-10">
          <h2
            className="text-2xl sm:text-4xl font-playfair font-bold mt-1"
            style={{ color: theme.primary }}
          >
            {t.brideAndGroom}
          </h2>
          <MandalaDivider color={theme.secondary} className="my-3" />
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-8 lg:gap-12 items-stretch">
          {/* GROOM CARD */}
          <div className="bg-white/90 rounded-2xl p-3 sm:p-8 shadow-royal border border-gold/30 flex flex-col items-center text-center relative overflow-hidden transition-all duration-300 hover:shadow-gold-subtle">
            <div className="w-10 sm:w-16 h-1 rounded-full mb-3 sm:mb-6" style={{ backgroundColor: theme.secondary }} />

            <div className="relative w-28 h-36 sm:w-52 sm:h-64 jharokha-frame p-1.5 sm:p-2 border-2 border-gold/70 shadow-lg mb-3 sm:mb-6 bg-ivory">
              <div className="w-full h-full overflow-hidden rounded-t-[50%_35%] rounded-b-md">
                <picture>
                  {groomWebp && <source srcSet={groomWebp} type="image/webp" />}
                  <img
                    src={groomPhoto}
                    alt={groom.name || 'वर'}
                    width={640}
                    height={853}
                    className="w-full h-full object-cover"
                    style={{
                      objectPosition: `${groomFrame.x ?? 50}% ${groomFrame.y ?? 15}%`,
                      transform: `scale(${groomFrame.zoom ?? 1})`
                    }}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>
            </div>

            <span className="text-[10px] sm:text-xs font-poppins tracking-widest text-gold-antique font-bold">
              {t.theGroom}
            </span>
            <h3 className="text-lg sm:text-2xl font-playfair font-bold mt-1 mb-1 sm:mb-2" style={{ color: theme.primary }}>
              {localizeText(groom.name || 'Amit', lang)}
            </h3>
            {groom.nickname && (
              <span className="text-[10px] sm:text-xs font-poppins italic text-brown/60 -mt-0.5 mb-2 block">
                ({t.fondlyCalled} "{localizeText(groom.nickname, lang)}")
              </span>
            )}

            <div className="text-[11px] sm:text-xs font-poppins text-brown/85 space-y-1 my-2 sm:my-3 py-2 sm:py-3 border-y border-gold/20 w-full leading-snug break-words">
              <p>
                <strong className="text-brown font-semibold">{t.fatherLabel}</strong> {localizeText(groom.father || 'Late Radhey Shyam', lang)}
              </p>
              <p>
                <strong className="text-brown font-semibold">{t.motherLabel}</strong> {localizeText(groom.mother || 'Usha Devi', lang)}
              </p>
              {groom.grandfather && (
                <p className="text-brown/70 text-[10px] sm:text-[11px]">
                  {t.grandsonOf} {localizeText(groom.grandfather, lang)} &amp; {localizeText(groom.grandmother, lang)}
                </p>
              )}
            </div>

            {groom.intro && (
              <p className="text-[11px] sm:text-sm font-poppins text-brown/90 leading-relaxed mt-1 sm:mt-2 italic px-1 sm:px-2">
                "{localizeText(groom.intro, lang)}"
              </p>
            )}
          </div>

          {/* BRIDE CARD */}
          <div className="bg-white/90 rounded-2xl p-3 sm:p-8 shadow-royal border border-gold/30 flex flex-col items-center text-center relative overflow-hidden transition-all duration-300 hover:shadow-gold-subtle">
            <div className="w-10 sm:w-16 h-1 rounded-full mb-3 sm:mb-6" style={{ backgroundColor: theme.secondary }} />

            <div className="relative w-28 h-36 sm:w-52 sm:h-64 jharokha-frame p-1.5 sm:p-2 border-2 border-gold/70 shadow-lg mb-3 sm:mb-6 bg-ivory">
              <div className="w-full h-full overflow-hidden rounded-t-[50%_35%] rounded-b-md">
                <picture>
                  {brideWebp && <source srcSet={brideWebp} type="image/webp" />}
                  <img
                    src={bridePhoto}
                    alt={bride.name || 'वधू'}
                    width={640}
                    height={853}
                    className="w-full h-full object-cover"
                    style={{
                      objectPosition: `${brideFrame.x ?? 50}% ${brideFrame.y ?? 15}%`,
                      transform: `scale(${brideFrame.zoom ?? 1})`
                    }}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>
            </div>

            <span className="text-[10px] sm:text-xs font-poppins tracking-widest text-gold-antique font-bold">
              {t.theBride}
            </span>
            <h3 className="text-lg sm:text-2xl font-playfair font-bold mt-1 mb-1 sm:mb-2" style={{ color: theme.primary }}>
              {localizeText(bride.name || 'Anjani', lang)}
            </h3>
            {bride.nickname && (
              <span className="text-[10px] sm:text-xs font-poppins italic text-brown/60 -mt-0.5 mb-2 block">
                ({t.fondlyCalled} "{localizeText(bride.nickname, lang)}")
              </span>
            )}

            <div className="text-[11px] sm:text-xs font-poppins text-brown/85 space-y-1 my-2 sm:my-3 py-2 sm:py-3 border-y border-gold/20 w-full leading-snug break-words">
              <p>
                <strong className="text-brown font-semibold">{t.fatherLabel}</strong> {localizeText(bride.father || 'Late Munna Lal', lang)}
              </p>
              <p>
                <strong className="text-brown font-semibold">{t.motherLabel}</strong> {localizeText(bride.mother || 'Guddi Devi', lang)}
              </p>
              {bride.grandfather && (
                <p className="text-brown/70 text-[10px] sm:text-[11px]">
                  {t.granddaughterOf} {localizeText(bride.grandfather, lang)} &amp; {localizeText(bride.grandmother, lang)}
                </p>
              )}
            </div>

            {bride.intro && (
              <p className="text-[11px] sm:text-sm font-poppins text-brown/90 leading-relaxed mt-1 sm:mt-2 italic px-1 sm:px-2">
                "{localizeText(bride.intro, lang)}"
              </p>
            )}
          </div>
        </div>

        <div className="mt-12 text-center">
          <LotusMotif className="w-12 h-12 mx-auto" color={theme.secondary} />
        </div>
      </div>
    </section>
  );
}
