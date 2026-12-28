import React from 'react';
import MandalaDivider from '../motifs/MandalaDivider';
import { MapPin, Phone, MessageCircle, Navigation, Calendar, Clock, Users } from 'lucide-react';
import { formatIndianDate } from '../../utils/translations';

export default function VenueMap({ invitation, theme, t }) {
  const details = invitation?.weddingDetails || {};
  const venueName = details.venueName || 'शाही विवाह वाटिका एवं मंडप';
  const address = details.venueAddress || '';
  const city = details.city || '';
  const state = details.state || '';
  const fullAddress = [address, city, state].filter(Boolean).join(', ');
  const phone = details.contactNumber || '';
  const whatsapp = details.whatsappNumber || phone || '';
  const mapUrl = details.googleMapsUrl || `https://maps.google.com/?q=${encodeURIComponent(venueName + ' ' + fullAddress)}`;
  const cleanWaNumber = whatsapp.replace(/[^0-9]/g, '');

  // Build Contact List (from details.contacts or fallback to parents / helpline)
  const contacts = Array.isArray(details.contacts) && details.contacts.length > 0
    ? details.contacts.filter(c => c.name || c.phone)
    : [
        ...(invitation?.groom?.father ? [{ name: invitation.groom.father, relation: 'वर पक्ष', phone: phone }] : []),
        ...(invitation?.bride?.father ? [{ name: invitation.bride.father, relation: 'वधू पक्ष', phone: whatsapp || phone }] : []),
      ].filter(c => c.phone);

  return (
    <section className="py-14 px-4 sm:px-6 relative">
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="text-center">
          <span className="text-xs font-cinzel uppercase font-semibold tracking-[0.25em] text-gold-antique">
            {t.destinationCelebration}
          </span>
          <h2
            className="text-2xl sm:text-4xl font-playfair font-bold mt-1"
            style={{ color: theme.primary }}
          >
            {t.venueAndDirections}
          </h2>
          <MandalaDivider color={theme.secondary} className="my-3" />
        </div>

        {/* Venue & Map Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white/90 rounded-3xl p-6 sm:p-10 shadow-royal border border-gold/40">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs font-poppins text-vermilion font-bold">
                {t.auspiciousDestination}
              </span>
              <h3 className="text-2xl sm:text-3xl font-playfair font-bold text-maroon mt-1" style={{ color: theme.primary }}>
                {venueName}
              </h3>
              {fullAddress && (
                <p className="text-sm font-poppins text-brown/80 mt-2 flex items-start gap-2">
                  <MapPin className="w-5 h-5 text-vermilion shrink-0 mt-0.5" />
                  <span>{fullAddress}</span>
                </p>
              )}
            </div>

            <div className="p-4 rounded-xl bg-ivory/80 border border-gold/30 space-y-2 text-xs font-poppins text-brown">
              {details.date && (
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-vermilion" />
                  <span className="font-semibold">
                    {formatIndianDate(details.date)}
                  </span>
                </div>
              )}
              {details.time && (
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-vermilion" />
                  <span>{t.receptionTimePrefix} {details.time}</span>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-poppins font-bold text-ivory transition-transform hover:scale-105 shadow-md"
                style={{ backgroundColor: theme.primary }}
              >
                <Navigation className="w-4 h-4 text-gold" />
                <span>{t.getDirections}</span>
              </a>

              {cleanWaNumber && (
                <a
                  href={`https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(`${t.whatsappHello} ${invitation?.groom?.name || 'वर'} एवं ${invitation?.bride?.name || 'वधू'}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-poppins font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-transform hover:scale-105 shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.contactWhatsapp}</span>
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 h-72 sm:h-80 rounded-2xl overflow-hidden border-2 border-gold/40 shadow-inner relative bg-ivory">
            <iframe
              title="Wedding Venue Map"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              src={`https://maps.google.com/maps?q=${encodeURIComponent(venueName + ' ' + city)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
            />
          </div>
        </div>

        {/* Family Contact List Card */}
        {contacts.length > 0 && (
          <div className="bg-white/95 rounded-3xl p-6 sm:p-8 shadow-royal border border-gold/40">
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-2 text-vermilion mb-1">
                <Users className="w-4 h-4" />
                <span className="text-xs font-cinzel font-bold uppercase tracking-widest text-gold-antique">
                  संपर्क सूत्र
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-playfair font-bold" style={{ color: theme.primary }}>
                {t.contactListTitle}
              </h3>
              <p className="text-xs font-poppins text-brown/70 mt-1">
                {t.contactListSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contacts.map((c, idx) => {
                const digits = (c.phone || '').replace(/[^0-9]/g, '');
                return (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-ivory/75 border border-gold/30 hover:border-gold transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="font-playfair font-bold text-sm sm:text-base text-maroon truncate" style={{ color: theme.primary }}>
                        {c.name}
                      </p>
                      {c.relation && (
                        <p className="text-[11px] font-poppins text-brown/70 truncate">
                          {c.relation}
                        </p>
                      )}
                      {c.phone && (
                        <p className="text-xs font-mono font-medium text-brown mt-0.5">
                          {c.phone}
                        </p>
                      )}
                    </div>

                    {c.phone && (
                      <div className="flex items-center gap-2 shrink-0">
                        <a
                          href={`tel:${c.phone.replace(/\s+/g, '')}`}
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-xs font-poppins font-bold text-ivory shadow-sm hover:scale-105 transition-transform"
                          style={{ backgroundColor: theme.primary }}
                          title={t.callNow}
                        >
                          <Phone className="w-3.5 h-3.5 text-gold" />
                          <span className="hidden sm:inline">{t.callNow}</span>
                        </a>

                        {digits && (
                          <a
                            href={`https://wa.me/${digits}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-full text-white bg-emerald-600 hover:bg-emerald-700 shadow-sm hover:scale-105 transition-transform"
                            title="WhatsApp"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
