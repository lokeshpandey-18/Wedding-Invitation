import React from 'react';
import MandalaDivider from '../motifs/MandalaDivider';
import KalashMotif from '../motifs/KalashMotif';

export default function FamilyIntroduction({ invitation, theme, t }) {
  const brideFamily = invitation?.familyDetails?.brideFamily || {};
  const groomFamily = invitation?.familyDetails?.groomFamily || {};

  // Extract last surname safely or fall back gracefully
  const groomSurname = (invitation?.groom?.name || '').split(' ').slice(-1)[0] || '';
  const brideSurname = (invitation?.bride?.name || '').split(' ').slice(-1)[0] || '';

  return (
    <section className="py-14 px-4 sm:px-6 relative">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-xs font-cinzel uppercase font-semibold tracking-[0.25em] text-gold-antique">
            {t.eldersBlessings}
          </span>
          <h2
            className="text-2xl sm:text-4xl font-playfair font-bold mt-1"
            style={{ color: theme.primary }}
          >
            {t.familyIntroductions}
          </h2>
          <MandalaDivider color={theme.secondary} className="my-3" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* GROOM'S FAMILY */}
          <div className="bg-white/90 rounded-2xl p-6 sm:p-8 shadow-royal border border-gold/30 relative">
            <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gold/30">
              <KalashMotif className="w-8 h-8" color={theme.secondary} />
              <div>
                <span className="text-[11px] font-poppins text-brown/65">
                  {t.groomsSide}
                </span>
                <h3 className="text-xl font-playfair font-bold" style={{ color: theme.primary }}>
                  {groomSurname ? `${groomSurname} ${t.familySuffix}` : t.groomsSide}
                </h3>
              </div>
            </div>

            <div className="space-y-3 text-xs sm:text-sm font-poppins text-brown/90">
              {(groomFamily.grandfather || invitation?.groom?.grandfather) && (
                <div>
                  <span className="font-semibold text-brown block text-xs">{t.grandparentsLabel}</span>
                  <p>{groomFamily.grandfather || invitation?.groom?.grandfather} एवं {groomFamily.grandmother || invitation?.groom?.grandmother}</p>
                </div>
              )}

              <div>
                <span className="font-semibold text-brown block text-xs">{t.parentsLabel}</span>
                <p>
                  {invitation?.groom?.father || groomFamily.father || 'श्री राजेश पटेल'} एवं{' '}
                  {invitation?.groom?.mother || groomFamily.mother || 'श्रीमती गीता पटेल'}
                </p>
              </div>

              {groomFamily.others && groomFamily.others.length > 0 && (
                <div>
                  <span className="font-semibold text-brown block text-xs">{t.otherMembersLabel}</span>
                  <ul className="list-disc list-inside space-y-1 text-xs text-brown/80 mt-1">
                    {groomFamily.others.map((member, i) => (
                      <li key={i}>{member}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* BRIDE'S FAMILY */}
          <div className="bg-white/90 rounded-2xl p-6 sm:p-8 shadow-royal border border-gold/30 relative">
            <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gold/30">
              <KalashMotif className="w-8 h-8" color={theme.secondary} />
              <div>
                <span className="text-[11px] font-poppins text-brown/65">
                  {t.bridesSide}
                </span>
                <h3 className="text-xl font-playfair font-bold" style={{ color: theme.primary }}>
                  {brideSurname ? `${brideSurname} ${t.familySuffix}` : t.bridesSide}
                </h3>
              </div>
            </div>

            <div className="space-y-3 text-xs sm:text-sm font-poppins text-brown/90">
              {(brideFamily.grandfather || invitation?.bride?.grandfather) && (
                <div>
                  <span className="font-semibold text-brown block text-xs">{t.grandparentsLabel}</span>
                  <p>{brideFamily.grandfather || invitation?.bride?.grandfather} एवं {brideFamily.grandmother || invitation?.bride?.grandmother}</p>
                </div>
              )}

              <div>
                <span className="font-semibold text-brown block text-xs">{t.parentsLabel}</span>
                <p>
                  {invitation?.bride?.father || brideFamily.father || 'श्री रमेश शर्मा'} एवं{' '}
                  {invitation?.bride?.mother || brideFamily.mother || 'श्रीमती सुनीता शर्मा'}
                </p>
              </div>

              {brideFamily.others && brideFamily.others.length > 0 && (
                <div>
                  <span className="font-semibold text-brown block text-xs">{t.otherMembersLabel}</span>
                  <ul className="list-disc list-inside space-y-1 text-xs text-brown/80 mt-1">
                    {brideFamily.others.map((member, i) => (
                      <li key={i}>{member}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
