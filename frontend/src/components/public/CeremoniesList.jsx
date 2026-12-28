import React from 'react';
import MandalaDivider from '../motifs/MandalaDivider';
import GaneshaMotif from '../motifs/GaneshaMotif';
import KalashMotif from '../motifs/KalashMotif';
import AgniKundMotif from '../motifs/AgniKundMotif';
import DiyaMotif from '../motifs/DiyaMotif';
import LotusMotif from '../motifs/LotusMotif';
import { Calendar, Clock, MapPin, Navigation, Shirt } from 'lucide-react';
import { formatIndianDate } from '../../utils/translations';

export default function CeremoniesList({ invitation, theme, t }) {
  const rawEvents = invitation?.events || [];
  const events = [...rawEvents].sort((a, b) => {
    const dateA = a.date || '';
    const dateB = b.date || '';
    if (dateA !== dateB) return dateA.localeCompare(dateB);
    return (a.order || 0) - (b.order || 0);
  });

  if (!events || events.length === 0) return null;

  // Group events by date chronologically
  const groupedByDate = events.reduce((acc, evt) => {
    const key = evt.date || 'Auspicious Date';
    if (!acc[key]) acc[key] = [];
    acc[key].push(evt);
    return acc;
  }, {});

  const dateKeys = Object.keys(groupedByDate).sort((a, b) => a.localeCompare(b));

  const renderIcon = (type) => {
    switch (type) {
      case 'ganesha':
        return <GaneshaMotif className="w-8 h-8" color={theme.secondary} />;
      case 'kalash':
        return <KalashMotif className="w-8 h-8" color={theme.secondary} />;
      case 'fire':
      case 'pheras':
        return <AgniKundMotif className="w-8 h-8" color={theme.secondary} />;
      case 'diya':
        return <DiyaMotif className="w-8 h-8" color={theme.secondary} />;
      default:
        return <LotusMotif className="w-8 h-8" color={theme.secondary} />;
    }
  };

  let runningIndex = 0;

  return (
    <section className="py-16 px-4 sm:px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-cinzel uppercase font-semibold tracking-[0.25em] text-gold-antique">
            {t.sacredRituals}
          </span>
          <h2
            className="text-2xl sm:text-4xl font-playfair font-bold mt-1"
            style={{ color: theme.primary }}
          >
            {t.weddingCeremonies}
          </h2>
          <p className="text-xs sm:text-sm font-poppins text-brown/75 max-w-lg mx-auto mt-2">
            {t.ceremoniesSubtitle}
          </p>
          <MandalaDivider color={theme.secondary} className="my-3" />
        </div>

        {/* Grouped Event Containers with Date Headline ABOVE each Container */}
        <div className="space-y-12">
          {dateKeys.map((dateKey) => {
            const dayEvents = groupedByDate[dateKey];
            const dateHeadline = formatIndianDate(dateKey);

            return (
              <div key={dateKey} className="space-y-5">
                {/* Date Headline ABOVE the Container */}
                <div className="flex flex-col items-center text-center">
                  <div
                    className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full shadow-md border-2 bg-white/95"
                    style={{ borderColor: theme.secondary }}
                  >
                    <Calendar className="w-4 h-4 text-vermilion shrink-0" />
                    <h3
                      className="text-sm sm:text-lg font-cinzel font-bold tracking-wider uppercase"
                      style={{ color: theme.primary }}
                    >
                      {dateHeadline}
                    </h3>
                  </div>
                </div>

                {/* Date Events Container */}
                <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-4 sm:p-8 border border-gold/40 shadow-royal">
                  <div
                    className={`grid gap-6 ${
                      dayEvents.length === 1
                        ? 'grid-cols-1 max-w-md mx-auto'
                        : dayEvents.length === 2
                        ? 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto'
                        : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                    }`}
                  >
                    {dayEvents.map((evt, idx) => {
                      runningIndex += 1;
                      const ritualNumber = runningIndex;

                      return (
                        <div
                          key={evt.id || idx}
                          className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gold/35 flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-gold-subtle group"
                        >
                          {evt.image ? (
                            <div className="relative h-44 w-full overflow-hidden bg-maroon/10">
                              <img
                                src={evt.image}
                                alt={evt.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                loading="lazy"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                              <div className="absolute top-3 left-3 bg-maroon/90 text-gold text-xs font-cinzel font-bold px-3 py-1 rounded-full border border-gold/40 backdrop-blur-sm">
                                {t.ritualLabel} {ritualNumber}
                              </div>

                              <div className="absolute bottom-3 right-3 bg-ivory/90 p-2 rounded-xl border border-gold/50 shadow-md">
                                {renderIcon(evt.iconType)}
                              </div>
                            </div>
                          ) : (
                            <div className="h-20 bg-ivory flex items-center justify-between px-6 border-b border-gold/20">
                              <span className="text-xs font-cinzel font-bold text-maroon bg-gold/20 px-3 py-1 rounded-full">
                                {t.ritualLabel} {ritualNumber}
                              </span>
                              {renderIcon(evt.iconType)}
                            </div>
                          )}

                          <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                            <div>
                              <h4 className="text-xl font-playfair font-bold text-maroon" style={{ color: theme.primary }}>
                                {evt.title}
                              </h4>

                              {evt.subtitle && (
                                <p className="text-xs font-poppins text-gold-antique italic mt-0.5 mb-3">
                                  {evt.subtitle}
                                </p>
                              )}

                              <div className="space-y-2 my-3 text-xs font-poppins text-brown/90 border-t border-gold/20 pt-3">
                                {evt.time && (
                                  <div className="flex items-center gap-2">
                                    <Clock className="w-4 h-4 text-vermilion shrink-0" />
                                    <span className="font-semibold">{evt.time}</span>
                                  </div>
                                )}

                                {evt.venue && (
                                  <div className="flex items-start gap-2">
                                    <MapPin className="w-4 h-4 text-vermilion shrink-0 mt-0.5" />
                                    <span>
                                      {evt.venue}
                                      {evt.address ? `, ${evt.address}` : ''}
                                    </span>
                                  </div>
                                )}

                                {evt.dressCode && (
                                  <div className="flex items-center gap-2 pt-1 text-gold-antique">
                                    <Shirt className="w-4 h-4 text-vermilion shrink-0" />
                                    <span className="font-medium">{t.attireLabel} {evt.dressCode}</span>
                                  </div>
                                )}
                              </div>

                              {evt.description && (
                                <p className="text-xs font-poppins text-brown/80 leading-relaxed border-t border-gold/15 pt-2">
                                  {evt.description}
                                </p>
                              )}
                            </div>

                            {evt.mapLink && (
                              <div className="mt-4 pt-3 border-t border-gold/20">
                                <a
                                  href={evt.mapLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 text-xs font-poppins font-semibold text-vermilion hover:text-maroon transition-colors"
                                >
                                  <Navigation className="w-3.5 h-3.5" />
                                  <span>{t.viewCeremonyMap}</span>
                                </a>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
