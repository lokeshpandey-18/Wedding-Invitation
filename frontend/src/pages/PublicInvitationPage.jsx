import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { getTheme } from '../utils/themes';
import { TRANSLATIONS } from '../utils/translations';

// Streamlined Public Sections
import OpeningCard from '../components/public/OpeningCard';
import HeroSection from '../components/public/HeroSection';
import BrideGroomIntro from '../components/public/BrideGroomIntro';
import CountdownTimer from '../components/public/CountdownTimer';
import OrderOfEvents from '../components/public/OrderOfEvents';
import ContactSection from '../components/public/ContactSection';
import FinalBlessings from '../components/public/FinalBlessings';

// Motifs & Controls
import PetalShower from '../components/public/PetalShower';
import MusicPlayer from '../components/public/MusicPlayer';
import GaneshaMotif from '../components/motifs/GaneshaMotif';
import { Languages, RefreshCw } from 'lucide-react';

export default function PublicInvitationPage() {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const isPreview = searchParams.get('preview') === 'true';

  const [invitation, setInvitation] = useState(null);
  const [blessingCount, setBlessingCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isOpened, setIsOpened] = useState(false);
  const [playMusicTrigger, setPlayMusicTrigger] = useState(false);
  const [lang, setLang] = useState('hi');

  const t = TRANSLATIONS[lang] || TRANSLATIONS.hi;

  useEffect(() => {
    async function fetchWedding() {
      setLoading(true);
      setError(null);
      try {
        const baseEndpoint = slug ? `/api/public/invite/${slug}` : '/api/public/wedding';
        const url = `${baseEndpoint}${isPreview ? '?preview=true' : ''}`;
        const res = await fetch(url);
        const data = await res.json();

        if (res.ok && data.success) {
          setInvitation(data.invitation);
          const gName = data.invitation?.groom?.name || 'Amit';
          const bName = data.invitation?.bride?.name || 'Anjani';
          document.title = `${gName} and ${bName} Wedding`;
          setBlessingCount(typeof data.blessingCount === 'number' ? data.blessingCount : (data.invitation?.blessingCount || 0));
          if (data.invitation.themeSettings?.language) {
            setLang(data.invitation.themeSettings.language);
          }
          if (data.invitation.themeSettings?.enableOpeningScreen === false) {
            setIsOpened(true);
          }
        } else {
          setError(data.message || t.notAccessible);
        }
      } catch (err) {
        console.error('Error fetching wedding invitation:', err);
        setError(t.errServer);
      } finally {
        setLoading(false);
      }
    }

    fetchWedding();
  }, [slug, isPreview]);

  if (loading) {
    return (
      <div className="min-h-screen bg-ivory flex flex-col items-center justify-center p-6 text-center">
        <GaneshaMotif className="w-20 h-20 animate-pulse text-gold mb-4" color="#C5A15B" />
        <h2 className="text-xl font-cinzel font-bold text-maroon">
          {t.loadingTitle}
        </h2>
        <p className="text-sm font-devanagari text-brown/75 mt-1">
          {t.ganeshNamah}
        </p>
      </div>
    );
  }

  if (error || !invitation) {
    return (
      <div className="min-h-screen bg-ivory flex flex-col items-center justify-center p-6 text-center">
        <div className="max-w-md bg-white p-8 rounded-2xl shadow-royal border border-gold/40">
          <GaneshaMotif className="w-16 h-16 mx-auto text-gold mb-3" color="#C5A15B" />
          <h2 className="text-2xl font-playfair font-bold text-maroon mb-2">
            {t.weddingInvitationHeading}
          </h2>
          <p className="text-sm font-poppins text-brown/80 mb-6 leading-relaxed">
            {error || t.notAccessible}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-cinzel font-bold text-ivory bg-maroon hover:bg-maroon-dark transition-all"
          >
            <RefreshCw className="w-4 h-4 text-gold" />
            <span>Retry</span>
          </button>
        </div>
      </div>
    );
  }

  const theme = getTheme(invitation.themeSettings?.themeId);
  const themeSettings = invitation.themeSettings || {};

  return (
    <div
      className="min-h-screen overflow-x-hidden transition-colors duration-500 relative"
      style={{
        backgroundColor: theme.bg,
        color: theme.textDark
      }}
    >
      {/* Top Right Language Switcher (positioned neatly beside compact music icon) */}
      <div className="fixed top-3 right-14 sm:top-4 sm:right-16 z-50">
        <button
          type="button"
          onClick={() => setLang(prev => prev === 'hi' ? 'en' : 'hi')}
          className="flex items-center gap-1 p-1 rounded-full bg-ivory/95 backdrop-blur-md border border-gold/60 shadow-md text-xs font-poppins font-bold transition-all hover:shadow-lg"
          title="भाषा बदलें / Change Language"
          aria-label="Toggle Hindi or English language"
        >
          <Languages className="w-3.5 h-3.5 text-vermilion ml-2 mr-0.5" />
          <span
            className={`px-2 py-1 rounded-full transition-all ${
              lang === 'hi' ? 'bg-maroon text-gold shadow-sm' : 'text-brown/75'
            }`}
          >
            हिंदी
          </span>
          <span
            className={`px-2 py-1 rounded-full transition-all ${
              lang === 'en' ? 'bg-maroon text-gold shadow-sm' : 'text-brown/75'
            }`}
          >
            EN
          </span>
        </button>
      </div>

      {/* Opening Screen */}
      {themeSettings.enableOpeningScreen !== false && !isOpened && (
        <OpeningCard
          invitation={invitation}
          theme={theme}
          t={t}
          lang={lang}
          onOpen={() => {
            setIsOpened(true);
            setPlayMusicTrigger(true);
          }}
        />
      )}

      {/* Flower Petals Animation */}
      {themeSettings.enablePetalAnimation !== false && (
        <PetalShower enabled={true} />
      )}

      {/* Shree Ganesh Ji Bhajans Music Player */}
      {themeSettings.enableBackgroundMusic !== false && (
        <MusicPlayer
          musicUrl={themeSettings.musicUrl}
          playlist={themeSettings.playlist}
          autoPlayTriggered={playMusicTrigger}
          enabled={true}
          t={t}
        />
      )}

      {/* STREAMLINED WEDDING SECTIONS IN REQUESTED ORDER */}
      <main className="relative z-10 max-w-7xl mx-auto">
        {/* 1. Hero + Scratchable Date Reveal */}
        <HeroSection invitation={invitation} theme={theme} t={t} lang={lang} />

        {/* 2. Bride & Groom Details with Face-First Framing */}
        <BrideGroomIntro invitation={invitation} theme={theme} t={t} lang={lang} />

        {/* 3. Live Wedding Countdown Timer */}
        <CountdownTimer invitation={invitation} theme={theme} t={t} lang={lang} />

        {/* 4. Order of Events (3 Ceremonies) + Wedding Location */}
        <OrderOfEvents invitation={invitation} theme={theme} t={t} lang={lang} />

        {/* 4. Family Members & Contact Details */}
        <ContactSection invitation={invitation} theme={theme} t={t} lang={lang} />

        {/* 5. Closing & WhatsApp Share */}
        <FinalBlessings invitation={invitation} theme={theme} t={t} lang={lang} />
      </main>
    </div>
  );
}
