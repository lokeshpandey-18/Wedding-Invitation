import React from 'react';
import MandalaDivider from '../motifs/MandalaDivider';
import KalashMotif from '../motifs/KalashMotif';

export default function InvitationMessage({ invitation, theme, t }) {
  const brideName = invitation?.bride?.name || 'प्रिया';
  const groomName = invitation?.groom?.name || 'राहुल';
  const brideFather = invitation?.bride?.father || 'श्री रमेश शर्मा';
  const brideMother = invitation?.bride?.mother || 'श्रीमती सुनीता शर्मा';
  const groomFather = invitation?.groom?.father || 'श्री राजेश पटेल';
  const groomMother = invitation?.groom?.mother || 'श्रीमती गीता पटेल';

  const message = invitation?.weddingDetails?.invitationMessage || t.defaultInviteMsg;
  const familyBlessing = invitation?.weddingDetails?.familyBlessingMessage || t.defaultFamilyBlessing;
  const shloka = invitation?.weddingDetails?.religiousBlessing || t.mangalShloka;

  return (
    <section className="py-12 px-4 sm:px-6 relative">
      <div className="max-w-3xl mx-auto bg-white/90 backdrop-blur-sm rounded-2xl p-6 sm:p-12 shadow-royal border border-gold/40 text-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none">
          <KalashMotif className="w-64 h-64" color={theme.primary} />
        </div>

        <span className="text-xs font-cinzel uppercase font-semibold tracking-[0.25em] text-gold-antique">
          {t.auspiciousInvitation}
        </span>

        <h2
          className="text-2xl sm:text-3xl font-playfair font-bold mt-2 mb-4"
          style={{ color: theme.primary }}
        >
          {t.cordiallyInvited}
        </h2>

        <MandalaDivider color={theme.secondary} className="my-4" />

        <p className="text-sm sm:text-base font-devanagari text-vermilion font-semibold tracking-wide mb-6">
          {shloka}
        </p>

        <p className="text-base sm:text-lg font-poppins leading-relaxed text-brown max-w-2xl mx-auto text-center">
          {message}
        </p>

        <div className="mt-8 pt-6 border-t border-gold/30 grid grid-cols-1 sm:grid-cols-2 gap-6 text-center">
          <div className="p-4 rounded-xl bg-ivory/60 border border-gold/20">
            <span className="text-xs font-poppins font-semibold text-brown/70">
              {t.groomsSide}
            </span>
            <h4 className="text-lg font-playfair font-bold mt-1" style={{ color: theme.primary }}>
              {groomName}
            </h4>
            <p className="text-xs font-poppins text-brown/80 mt-1">
              {t.sonOf} {groomMother} एवं {groomFather}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-ivory/60 border border-gold/20">
            <span className="text-xs font-poppins font-semibold text-brown/70">
              {t.bridesSide}
            </span>
            <h4 className="text-lg font-playfair font-bold mt-1" style={{ color: theme.primary }}>
              {brideName}
            </h4>
            <p className="text-xs font-poppins text-brown/80 mt-1">
              {t.daughterOf} {brideMother} एवं {brideFather}
            </p>
          </div>
        </div>

        <p className="text-sm font-poppins italic text-brown/75 mt-6 max-w-xl mx-auto">
          "{familyBlessing}"
        </p>
      </div>
    </section>
  );
}
