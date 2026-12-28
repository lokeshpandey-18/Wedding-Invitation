import React, { useState, useEffect, useRef } from 'react';

export default function MusicPlayer({
  musicUrl = '/audio/wedding-song.mp3',
  autoPlayTriggered = false,
  enabled = true
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // Use the exact wedding song if musicUrl is empty or legacy pixabay/old path
  const resolvedUrl =
    !musicUrl || musicUrl.includes('cdn.pixabay.com')
      ? '/audio/wedding-song.mp3'
      : musicUrl;

  useEffect(() => {
    if (!enabled) return;
    if (autoPlayTriggered && audioRef.current && !isPlaying) {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => {
          console.log('Audio autoplay prevented until user interaction:', err);
        });
    }
  }, [autoPlayTriggered, enabled]);

  if (!enabled) return null;

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.warn('Audio play failed:', err));
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={resolvedUrl}
        loop
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <button
        id="musicToggle"
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        title={isPlaying ? 'Pause Music' : 'Play Music'}
        className={`fixed top-3 right-3 sm:top-4 sm:right-4 z-50 flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full backdrop-blur-md border transition-all duration-200 shadow-md ${
          isPlaying
            ? 'bg-maroon/90 border-gold text-ivory shadow-gold-glow'
            : 'bg-maroon/75 border-gold/60 text-ivory/90 hover:bg-maroon hover:border-gold'
        }`}
      >
        <span className="flex items-center gap-[3px] h-[15px]" aria-hidden="true">
          <i
            className={`block w-[2px] rounded-full bg-current ${
              isPlaying ? 'animate-[musicBar_0.8s_ease-in-out_infinite_alternate]' : 'h-[6px] opacity-80'
            }`}
            style={isPlaying ? { height: '5px' } : undefined}
          />
          <i
            className={`block w-[2px] rounded-full bg-current ${
              isPlaying ? 'animate-[musicBar_0.8s_ease-in-out_infinite_alternate]' : 'h-[10px] opacity-80'
            }`}
            style={isPlaying ? { height: '5px', animationDelay: '-0.45s' } : undefined}
          />
          <i
            className={`block w-[2px] rounded-full bg-current ${
              isPlaying ? 'animate-[musicBar_0.8s_ease-in-out_infinite_alternate]' : 'h-[6px] opacity-80'
            }`}
            style={isPlaying ? { height: '5px', animationDelay: '-0.25s' } : undefined}
          />
        </span>
      </button>

      <style>{`
        @keyframes musicBar {
          from { height: 5px; opacity: 0.75; }
          to { height: 15px; opacity: 1; }
        }
      `}</style>
    </>
  );
}
