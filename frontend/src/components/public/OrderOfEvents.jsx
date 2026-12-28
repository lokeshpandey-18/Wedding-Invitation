import React from 'react';
import MandalaDivider from '../motifs/MandalaDivider';
import { MapPin, Clock, Navigation } from 'lucide-react';
import { formatIndianDate, localizeText } from '../../utils/translations';

export default function OrderOfEvents({ invitation, theme, t, lang = 'hi' }) {
  const events = [...(invitation?.events || [])].sort((a, b) => (a.order || 0) - (b.order || 0));
  const details = invitation?.weddingDetails || {};

  // Event 1: Ganesh Puja & Haldi
  const event1 = events[0] || {
    title: 'Ganesh Puja & Haldi',
    date: '2027-01-27',
    time: '7:00 am Onwards',
    description: 'Ganesh Puja and auspicious Haldi celebration.',
    venue: 'Malitola, Gandhi Nagar',
    address: 'Basti, Uttar Pradesh'
  };

  // Event 2: Mehndi
  const event2 = events[1] || {
    title: 'Mehndi',
    date: '2027-01-27',
    time: '8:00 P.M Onwards',
    description: 'Auspicious Mehndi celebration with traditional folk songs.',
    venue: 'Malitola, Gandhi Nagar',
    address: 'Basti, Uttar Pradesh'
  };

  // Event 3: Wedding
  const event3 = events[2] || {
    title: 'Wedding',
    date: details.date || '2027-01-28',
    time: 'Thursday • Wedding Ceremony',
    description: 'Sacred Wedding Ceremony, Varmala and Saat Phere.',
    venue: details.venueName || 'Nector Marriage Hall',
    address: [details.venueAddress, details.city, details.state].filter(Boolean).join(', ') || 'Belwa Dari, Basti, Uttar Pradesh'
  };

  const weddingVenueName = localizeText(details.venueName || event3.venue || 'Nector Marriage Hall', lang);
  const weddingVenueAddress = [
    localizeText(details.venueAddress || 'Belwa Dari', lang),
    details.city ? localizeText(details.city, lang) : '',
    localizeText(details.state || 'Uttar Pradesh', lang)
  ]
    .filter(Boolean)
    .join(', ');
  const rawLocationQuery = [details.venueName || event3.venue, details.venueAddress, details.city, details.state]
    .filter(Boolean)
    .join(', ');
  const weddingMapUrl =
    details.googleMapsUrl ||
    `https://maps.google.com/?q=${encodeURIComponent(rawLocationQuery || 'Nector Marriage Hall Belwa Dari Basti Uttar Pradesh')}`;

  return (
    <section className="py-16 px-4 sm:px-6 relative">
      <div className="max-w-5xl mx-auto">
        {/* Section Headline: Order of Events */}
        <div className="text-center mb-12">
          <span className="text-xs font-cinzel uppercase font-semibold tracking-[0.25em] text-gold-antique">
            {t.sacredCelebrationsEyebrow}
          </span>
          <h2
            className="text-3xl sm:text-4xl font-playfair font-bold mt-1"
            style={{ color: theme.primary }}
          >
            {t.orderOfEventsTitle}
          </h2>
          <MandalaDivider color={theme.secondary} className="my-3" />
        </div>

        {/* Zig-Zag Timeline Container matching Uploaded Template (identical 2-column alignment on mobile & desktop) */}
        <div className="relative bg-[#FAF0E4]/95 backdrop-blur-sm rounded-3xl p-3.5 sm:p-10 shadow-royal border-2 border-gold/50">
          {/* Vertical Dashed Center Line on Mobile & Desktop */}
          <div
            className="block absolute left-1/2 top-8 bottom-8 sm:top-12 sm:bottom-12 w-0.5 -translate-x-1/2 border-l-2 border-dashed opacity-65"
            style={{ borderColor: theme.primary }}
          />

          <div className="space-y-8 sm:space-y-14">
            {/* EVENT 1: Left = Ganesh Puja & Haldi Details | Right = Ganesh + Haldi Image */}
            <div className="grid grid-cols-2 gap-3 sm:gap-8 items-center relative">
              <div className="block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-[#FAF0E4] rounded-full p-1 sm:p-1.5 border border-gold/50 shadow-sm">
                <svg className="w-5 h-3.5 sm:w-7 sm:h-[18px]" viewBox="0 0 28 18" fill="none">
                  <path d="M2 12 Q14 2 25 9" stroke={theme.primary} strokeWidth="2" strokeLinecap="round" fill="none" />
                  <path d="M20 4 L26 9 L19 13" stroke={theme.primary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
              </div>

              <div className="text-right pr-2.5 sm:pr-10 space-y-1 sm:space-y-1.5">
                <h3
                  className="text-xl sm:text-4xl font-greatvibes tracking-wide leading-tight"
                  style={{ color: theme.primary }}
                >
                  {localizeText(event1.title, lang)}
                </h3>
                <p className="text-[11px] sm:text-base font-playfair font-bold text-brown">
                  {formatIndianDate(event1.date)}
                </p>
                {event1.time && (
                  <p className="text-[10px] sm:text-sm font-poppins font-semibold text-vermilion inline-flex items-center gap-1 sm:gap-1.5 justify-end">
                    <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                    <span>{localizeText(event1.time, lang)}</span>
                  </p>
                )}
                {event1.description && (
                  <p className="text-[10px] sm:text-sm font-poppins text-brown/85 italic leading-snug">
                    {localizeText(event1.description, lang)}
                  </p>
                )}
                {(event1.venue || event1.address) && (
                  <p className="text-[10px] sm:text-sm font-poppins text-brown/90 pt-0.5 sm:pt-1 leading-snug">
                    <strong className="text-maroon">{t.venueLabel}</strong>{' '}
                    {[localizeText(event1.venue, lang), localizeText(event1.address, lang)].filter(Boolean).join(', ')}
                  </p>
                )}
              </div>

              <div className="flex justify-center pl-2.5 sm:pl-10">
                <picture>
                  <source srcSet="/images/event-ganesh-haldi.webp" type="image/webp" />
                  <img
                    src="/images/event-ganesh-haldi.png"
                    alt="Ganesh Puja and Haldi"
                    width={329}
                    height={218}
                    className="w-full max-w-[140px] sm:max-w-[270px] h-auto object-contain rounded-xl sm:rounded-2xl"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>
            </div>

            {/* EVENT 2: Left = Mehndi Image | Right = Mehndi Details */}
            <div className="grid grid-cols-2 gap-3 sm:gap-8 items-center relative">
              <div className="block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-[#FAF0E4] rounded-full p-1 sm:p-1.5 border border-gold/50 shadow-sm">
                <svg className="w-5 h-3.5 sm:w-7 sm:h-[18px]" viewBox="0 0 28 18" fill="none">
                  <path d="M26 12 Q14 2 3 9" stroke={theme.primary} strokeWidth="2" strokeLinecap="round" fill="none" />
                  <path d="M8 4 L2 9 L9 13" stroke={theme.primary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
              </div>

              <div className="flex justify-center pr-2.5 sm:pr-10">
                <picture>
                  <source srcSet="/images/event-mehndi.webp" type="image/webp" />
                  <img
                    src="/images/event-mehndi.png"
                    alt="Mehndi Ceremony"
                    width={321}
                    height={227}
                    className="w-full max-w-[140px] sm:max-w-[250px] h-auto object-contain rounded-xl sm:rounded-2xl"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>

              <div className="text-left pl-2.5 sm:pl-10 space-y-1 sm:space-y-1.5">
                <h3
                  className="text-xl sm:text-4xl font-greatvibes tracking-wide leading-tight"
                  style={{ color: theme.primary }}
                >
                  {localizeText(event2.title, lang)}
                </h3>
                <p className="text-[11px] sm:text-base font-playfair font-bold text-brown">
                  {formatIndianDate(event2.date)}
                </p>
                {event2.time && (
                  <p className="text-[10px] sm:text-sm font-poppins font-semibold text-vermilion inline-flex items-center gap-1 sm:gap-1.5 justify-start">
                    <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                    <span>{localizeText(event2.time, lang)}</span>
                  </p>
                )}
                {event2.description && (
                  <p className="text-[10px] sm:text-sm font-poppins text-brown/85 italic leading-snug">
                    {localizeText(event2.description, lang)}
                  </p>
                )}
                {(event2.venue || event2.address) && (
                  <p className="text-[10px] sm:text-sm font-poppins text-brown/90 pt-0.5 sm:pt-1 leading-snug">
                    <strong className="text-maroon">{t.venueLabel}</strong>{' '}
                    {[localizeText(event2.venue, lang), localizeText(event2.address, lang)].filter(Boolean).join(', ')}
                  </p>
                )}
              </div>
            </div>

            {/* EVENT 3: Left = Wedding Details | Right = Wedding Couple Image */}
            <div className="grid grid-cols-2 gap-3 sm:gap-8 items-center relative">
              <div className="block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-[#FAF0E4] rounded-full p-1 sm:p-1.5 border border-gold/50 shadow-sm">
                <svg className="w-5 h-3.5 sm:w-7 sm:h-[18px]" viewBox="0 0 28 18" fill="none">
                  <path d="M2 12 Q14 2 25 9" stroke={theme.primary} strokeWidth="2" strokeLinecap="round" fill="none" />
                  <path d="M20 4 L26 9 L19 13" stroke={theme.primary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
              </div>

              <div className="text-right pr-2.5 sm:pr-10 space-y-1 sm:space-y-1.5">
                <h3
                  className="text-xl sm:text-4xl font-greatvibes tracking-wide leading-tight"
                  style={{ color: theme.primary }}
                >
                  {localizeText(event3.title, lang)}
                </h3>
                <p className="text-[11px] sm:text-base font-playfair font-bold text-brown">
                  {formatIndianDate(event3.date)}
                </p>
                {event3.time && (
                  <p className="text-[10px] sm:text-sm font-poppins font-semibold text-vermilion inline-flex items-center gap-1 sm:gap-1.5 justify-end">
                    <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                    <span>{localizeText(event3.time, lang)}</span>
                  </p>
                )}
                {event3.description && (
                  <p className="text-[10px] sm:text-sm font-poppins text-brown/85 italic leading-snug">
                    {localizeText(event3.description, lang)}
                  </p>
                )}
                {(event3.venue || event3.address) && (
                  <p className="text-[10px] sm:text-sm font-poppins text-brown/90 pt-0.5 sm:pt-1 leading-snug">
                    <strong className="text-maroon">{t.venueLabel}</strong>{' '}
                    {[localizeText(event3.venue, lang), localizeText(event3.address, lang)].filter(Boolean).join(', ')}
                  </p>
                )}
              </div>

              <div className="flex justify-center pl-2.5 sm:pl-10">
                <picture>
                  <source srcSet="/images/event-wedding.webp" type="image/webp" />
                  <img
                    src="/images/event-wedding.png"
                    alt="Wedding Ceremony"
                    width={325}
                    height={202}
                    className="w-full max-w-[140px] sm:max-w-[250px] h-auto object-contain rounded-xl sm:rounded-2xl"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>
            </div>
          </div>
        </div>

        {/* WEDDING LOCATION ONLY (No Grand Event) */}
        <div className="mt-12 max-w-2xl mx-auto">
          <div
            className="bg-white/95 rounded-3xl p-6 sm:p-10 shadow-2xl border-2 text-center space-y-4 relative overflow-hidden"
            style={{ borderColor: theme.secondary }}
          >
            <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full text-[11px] font-cinzel font-bold uppercase tracking-[0.2em] bg-maroon text-gold border border-gold/40">
              <MapPin className="w-3.5 h-3.5" />
              {t.weddingLocationEyebrow}
            </span>

            <h3
              className="text-2xl sm:text-4xl font-playfair font-bold pt-1"
              style={{ color: theme.primary }}
            >
              {t.weddingLocationTitle}
            </h3>

            <p className="text-sm sm:text-base font-playfair font-bold text-brown">
              {formatIndianDate(details.date || event3.date)}
            </p>

            <div className="p-5 rounded-2xl bg-ivory/85 border border-gold/35 max-w-lg mx-auto space-y-1.5">
              <p className="text-base sm:text-lg font-playfair font-bold text-maroon">
                {weddingVenueName}
              </p>
              {weddingVenueAddress && (
                <p className="text-xs sm:text-sm font-poppins text-brown/85 flex items-center justify-center gap-1.5">
                  <MapPin className="w-4 h-4 text-vermilion shrink-0" />
                  <span>{weddingVenueAddress}</span>
                </p>
              )}
            </div>

            <p className="text-xs sm:text-sm font-poppins text-brown/80 italic max-w-md mx-auto">
              {t.weddingLocationSubtitle}
            </p>

            <div className="pt-2">
              <a
                href={weddingMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs sm:text-sm font-cinzel font-bold uppercase tracking-wider text-ivory shadow-lg transition-transform hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, ${theme.primary} 0%, #42121F 100%)`,
                  border: `1.5px solid ${theme.secondary}`
                }}
              >
                <Navigation className="w-4 h-4 text-gold" />
                <span>{t.openGoogleMapsBtn}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
