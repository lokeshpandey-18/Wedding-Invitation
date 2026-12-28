import React from 'react';
import MandalaDivider from '../motifs/MandalaDivider';
import { Phone, MessageCircle, Users } from 'lucide-react';
import { localizeText } from '../../utils/translations';

export default function ContactSection({ invitation, theme, t, lang = 'hi' }) {
  const details = invitation?.weddingDetails || {};
  const familyMembers = invitation?.familyMembers || [
    'श्रीमती उषा देवी (माता)',
    'स्व. राधे श्याम (पिता)',
    'श्री रामलाल, श्री ग्यांदास',
    'श्री धर्मेन्द्र, श्री मिथलेश',
    'आशिष, पियुष',
    'एवं समस्त परिवार और मित्रगन'
  ];

  const contacts = Array.isArray(details.contacts) && details.contacts.length > 0
    ? details.contacts.filter(c => c.name || c.phone)
    : [
        { name: 'परिवार संपर्क सूत्र', relation: 'सम्पर्क विवरण', phone: '+918449197755' },
        { name: 'परिवार संपर्क सूत्र', relation: 'सम्पर्क विवरण', phone: '+918077863627' }
      ];

  return (
    <section className="py-10 sm:py-14 px-3 sm:px-6 relative">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 text-vermilion mb-1">
            <Users className="w-4 h-4" />
            <span className="text-[11px] sm:text-xs font-cinzel font-bold uppercase tracking-[0.22em] text-gold-antique">
              {t.familyContactsEyebrow}
            </span>
          </div>
          <h2
            className="text-2xl sm:text-4xl font-playfair font-bold mt-1"
            style={{ color: theme.primary }}
          >
            {t.contactDetailsHeading}
          </h2>
          <MandalaDivider color={theme.secondary} className="my-3" />
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 items-stretch">
          {/* परिवार के सदस्य (Family Members) */}
          <div className="bg-white/95 rounded-2xl sm:rounded-3xl p-3 sm:p-8 shadow-royal border border-gold/40 text-center flex flex-col justify-center">
            <div className="inline-block mx-auto px-3 sm:px-6 py-1.5 sm:py-2 rounded-full bg-maroon text-gold border border-gold/50 text-[11px] sm:text-sm font-devanagari font-bold mb-3 sm:mb-5 shadow-sm">
              {t.familyMembersHeading}
            </div>
            <ul className="space-y-1.5 sm:space-y-2 text-[11px] sm:text-base font-poppins font-semibold text-brown leading-snug break-words">
              {familyMembers.map((member, idx) => (
                <li key={idx}>{localizeText(member, lang)}</li>
              ))}
            </ul>
          </div>

          {/* संम्पर्क विवरण (Contact Numbers) */}
          <div className="bg-white/95 rounded-2xl sm:rounded-3xl p-3 sm:p-8 shadow-royal border border-gold/40 flex flex-col justify-center">
            <div className="text-center mb-3 sm:mb-5">
              <div className="inline-block px-3 sm:px-6 py-1.5 sm:py-2 rounded-full bg-maroon text-gold border border-gold/50 text-[11px] sm:text-sm font-devanagari font-bold shadow-sm">
                {t.contactsCardHeading}
              </div>
            </div>

            <div className="space-y-2.5 sm:space-y-3">
              {contacts.map((c, idx) => {
                const digits = (c.phone || '').replace(/[^0-9]/g, '');
                return (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3 p-2.5 sm:p-4 rounded-xl sm:rounded-2xl bg-ivory/80 border border-gold/30 hover:border-gold transition-colors"
                  >
                    <div className="min-w-0 text-center sm:text-left">
                      {c.name && (
                        <p className="font-poppins font-semibold text-[10px] sm:text-xs text-brown/75 truncate">
                          {localizeText(c.name, lang)}
                        </p>
                      )}
                      {c.phone && (
                        <p className="text-xs sm:text-lg font-mono font-bold tracking-tight sm:tracking-wide break-all" style={{ color: theme.primary }}>
                          {c.phone}
                        </p>
                      )}
                    </div>

                    {c.phone && (
                      <div className="flex items-center justify-center sm:justify-end gap-1.5 sm:gap-2 shrink-0">
                        <a
                          href={`tel:${c.phone.replace(/\s+/g, '')}`}
                          className="inline-flex items-center gap-1 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full text-[10px] sm:text-xs font-poppins font-bold text-ivory shadow-sm hover:scale-105 transition-transform"
                          style={{ backgroundColor: theme.primary }}
                          title={t.callNow}
                        >
                          <Phone className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gold" />
                          <span>{t.callNow}</span>
                        </a>

                        {digits && (
                          <a
                            href={`https://wa.me/${digits}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 sm:p-2.5 rounded-full text-white bg-emerald-600 hover:bg-emerald-700 shadow-sm hover:scale-105 transition-transform"
                            title="WhatsApp"
                          >
                            <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
