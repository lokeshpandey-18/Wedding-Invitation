import React, { useState } from 'react';
import MandalaDivider from '../motifs/MandalaDivider';
import LotusMotif from '../motifs/LotusMotif';
import ToranBorder from '../motifs/ToranBorder';
import { Share2, Check, MessageCircle } from 'lucide-react';
import { formatIndianDate, localizeText } from '../../utils/translations';

export default function FinalBlessings({ invitation, theme, t, lang = 'hi' }) {
  const [copied, setCopied] = useState(false);
  const groomName = localizeText(invitation?.groom?.name || 'Amit', lang);
  const brideName = localizeText(invitation?.bride?.name || 'Anjani', lang);
  const weddingDateStr = invitation?.weddingDetails?.date
    ? formatIndianDate(invitation.weddingDetails.date, lang)
    : '';

  const publicUrl = window.location.href;
  const whatsappShareText = encodeURIComponent(
    lang === 'hi'
      ? `🙏 *|| श्री गणेशाय नमः ||* 🙏\n\n*विवाह आमंत्रण*\n\nविघ्नहर्ता श्री गणेश जी की कृपा से *${groomName} एवं ${brideName}* के पावन विवाह समारोह (${weddingDateStr}) में आप सपरिवार सादर आमंत्रित हैं।\n\nडिजिटल विवाह निमंत्रण पत्र देखने हेतु लिंक खोलें:\n${publicUrl}\n\n_|| शुभम् भवतु ||_`
      : `🙏 *Wedding Invitation* 🙏\n\nWith the divine blessings of Lord Ganesha, we cordially invite you to celebrate the holy wedding ceremony of *${groomName} & ${brideName}* on *${weddingDateStr}*.\n\nPlease open our digital wedding invitation card:\n${publicUrl}\n\n_|| श्री गणेशाय नमः ||_`
  );

  const handleCopyLink = () => {
    navigator.clipboard.writeText(publicUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <footer className="pt-16 pb-28 px-4 sm:px-6 relative text-center">
      <div className="max-w-3xl mx-auto space-y-6">
        <LotusMotif className="w-16 h-16 mx-auto" color={theme.secondary} />

        <h3
          className="text-2xl sm:text-3xl font-devanagari font-bold"
          style={{ color: theme.primary }}
        >
          {t.shubhamBhavatu}
        </h3>

        <p className="text-sm sm:text-base font-poppins italic text-brown max-w-xl mx-auto leading-relaxed">
          {t.finalQuote}
        </p>

        <MandalaDivider color={theme.secondary} className="my-4" />

        <div className="space-y-1">
          <p className="text-xs font-poppins font-semibold text-gold-antique">
            {t.warmRegards}
          </p>
          <p className="text-lg font-playfair font-bold text-maroon" style={{ color: theme.primary }}>
            {groomName}{' '}
            <span className={lang === 'hi' ? 'font-devanagari text-gold mx-1' : 'font-greatvibes text-gold mx-1.5 text-xl font-normal'}>
              {t.wedsWord}
            </span>{' '}
            {brideName}
          </p>
          <p className="text-xs font-poppins text-brown/75">
            {t.bothFamilies}
          </p>
        </div>

        <div className="pt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`https://api.whatsapp.com/send?text=${whatsappShareText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-poppins font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-all shadow-md hover:scale-105"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{t.shareWhatsapp}</span>
          </a>

          <button
            onClick={handleCopyLink}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-poppins font-bold text-maroon bg-white border border-gold hover:bg-gold/10 transition-all shadow-sm"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span className="text-emerald-700">{t.linkCopied}</span>
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4 text-gold" />
                <span>{t.copyLink}</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="mt-16 pt-6 border-t border-gold/20 max-w-4xl mx-auto">
        <ToranBorder color={theme.secondary} />
        <p className="text-[11px] font-poppins text-brown/60 mt-3">
          {t.footerLine}
        </p>
      </div>
    </footer>
  );
}
