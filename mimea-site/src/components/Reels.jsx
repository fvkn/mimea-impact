import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Instagram, Play, ArrowRight, X, ChevronLeft, ChevronRight } from 'lucide-react';
const INSTAGRAM_URL = 'https://www.instagram.com/mimea_impact/';

// The reel files are exported without sound (the trending sound is added inside
// Instagram), so the lightbox plays a separate music file alongside the video.
const MUSIC_VOLUME = 0.6;
const FADE_OUT_SECONDS = 1.5;

// Auto-discover every .mp4 under src/assets/reels/, ordered by filename prefix.
// An .m4a or .mp3 with the same base name is played as that reel's music.
const videoModules = import.meta.glob('../assets/reels/*.mp4', { eager: true, import: 'default' });
const musicModules = import.meta.glob('../assets/reels/*.{m4a,mp3}', { eager: true, import: 'default' });

const baseName = (path) => path.split('/').pop().replace(/\.[^.]+$/, '');
const musicByKey = Object.fromEntries(
  Object.entries(musicModules).map(([path, url]) => [baseName(path), url])
);

const reels = Object.entries(videoModules)
  .map(([path, url]) => {
    const base = baseName(path);
    const label = base
      .replace(/^\d+[-_]*/, '')
      .replace(/[-_]+/g, ' ')
      .trim()
      .replace(/\b\w/g, (c) => c.toUpperCase());
    return { key: base, url, label, music: musicByKey[base] || null };
  })
  .sort((a, b) => a.key.localeCompare(b.key));

const absoluteUrl = (url) => new URL(url, window.location.href).href;

const ReelTile = ({ reel, onOpen }) => {
  const videoRef = useRef(null);

  const handleEnter = () => {
    videoRef.current?.play().catch(() => {});
  };
  const handleLeave = () => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    try { v.currentTime = 0.5; } catch { /* metadata not loaded yet */ }
  };

  return (
    <button
      type="button"
      onClick={onOpen}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className="group relative block w-full aspect-[9/16] rounded-2xl overflow-hidden bg-black shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 text-left"
      aria-label={reel.label}
    >
      <video
        ref={videoRef}
        src={`${reel.url}#t=0.5`}
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-300 group-hover:opacity-0">
        <div className="bg-black/40 backdrop-blur-sm text-white rounded-full p-4">
          <Play size={28} className="fill-white" />
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/70 to-transparent">
        <div className="text-white text-sm font-semibold drop-shadow">{reel.label}</div>
      </div>
    </button>
  );
};

const useMusicSync = (videoRef, musicRef, reelKey, musicSrc) => {
  useEffect(() => {
    const v = videoRef.current;
    const music = musicRef.current;
    if (!v || !music) return;
    if (!musicSrc) {
      music.pause();
      return;
    }
    if (music.src !== absoluteUrl(musicSrc)) music.src = musicSrc;
    let frame;
    let fadingOut = false;

    const target = () => (v.muted ? 0 : v.volume * MUSIC_VOLUME);
    const rampTo = (to, ms) => {
      cancelAnimationFrame(frame);
      const from = music.volume;
      const t0 = performance.now();
      const step = (now) => {
        const k = Math.min(1, (now - t0) / ms);
        music.volume = from + (to - from) * k;
        if (k < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };
    const sync = () => {
      if (music.duration) music.currentTime = v.currentTime % music.duration;
    };

    const onPlay = () => {
      fadingOut = false;
      sync();
      music.volume = 0;
      music.play().catch(() => {});
      rampTo(target(), 600);
    };
    const onPause = () => {
      cancelAnimationFrame(frame);
      music.pause();
    };
    const onSeeked = () => {
      sync();
      if (v.duration - v.currentTime > FADE_OUT_SECONDS) {
        fadingOut = false;
        rampTo(target(), 200);
      }
    };
    const onVolume = () => {
      cancelAnimationFrame(frame);
      music.volume = target();
    };
    const onTime = () => {
      if (!fadingOut && v.duration && v.duration - v.currentTime < FADE_OUT_SECONDS) {
        fadingOut = true;
        rampTo(0, FADE_OUT_SECONDS * 1000);
      }
    };

    v.addEventListener('play', onPlay);
    v.addEventListener('pause', onPause);
    v.addEventListener('ended', onPause);
    v.addEventListener('seeked', onSeeked);
    v.addEventListener('volumechange', onVolume);
    v.addEventListener('timeupdate', onTime);
    if (!v.paused) onPlay();

    return () => {
      cancelAnimationFrame(frame);
      music.pause();
      v.removeEventListener('play', onPlay);
      v.removeEventListener('pause', onPause);
      v.removeEventListener('ended', onPause);
      v.removeEventListener('seeked', onSeeked);
      v.removeEventListener('volumechange', onVolume);
      v.removeEventListener('timeupdate', onTime);
    };
  }, [videoRef, musicRef, reelKey, musicSrc]);
};

const ReelLightbox = ({ index, musicRef, onClose, onStep }) => {
  const { t } = useTranslation();
  const reel = reels[index];
  const videoRef = useRef(null);
  useMusicSync(videoRef, musicRef, reel.key, reel.music);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, onStep]);

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={reel.label}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 text-white/80 hover:text-white p-2"
        aria-label={t('reelsSection.close')}
      >
        <X size={30} />
      </button>

      {reels.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); onStep(-1); }}
            className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-2"
            aria-label={t('reelsSection.previous')}
          >
            <ChevronLeft size={40} />
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); onStep(1); }}
            className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-2"
            aria-label={t('reelsSection.next')}
          >
            <ChevronRight size={40} />
          </button>
        </>
      )}

      <div className="flex flex-col items-center gap-4" onClick={(e) => e.stopPropagation()}>
        <video
          key={reel.key}
          ref={videoRef}
          src={reel.url}
          controls
          autoPlay
          playsInline
          className="max-h-[80vh] max-w-[90vw] aspect-[9/16] rounded-2xl bg-black"
        />
        <div className="flex items-center gap-4 text-white">
          <span className="font-semibold">{reel.label}</span>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-white/70 hover:text-[#D4A056] transition-colors"
          >
            <Instagram size={16} /> @mimea_impact
          </a>
        </div>
      </div>
    </div>
  );
};

const Reels = () => {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState(null);
  const musicRef = useRef(null);

  // Created and started inside the click so Safari treats later plays as user-initiated.
  const open = (idx) => {
    if (!musicRef.current) {
      musicRef.current = new Audio();
      musicRef.current.loop = true;
      musicRef.current.preload = 'auto';
    }
    const src = reels[idx].music;
    if (src) {
      if (musicRef.current.src !== absoluteUrl(src)) musicRef.current.src = src;
      musicRef.current.volume = 0;
      musicRef.current.play().catch(() => {});
    }
    setOpenIndex(idx);
  };

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (dir) => setOpenIndex((i) => (i === null ? i : (i + dir + reels.length) % reels.length)),
    []
  );

  if (reels.length === 0) return null;

  return (
    <section className="py-20 px-6 bg-[#F9F8F4]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-[#D4A056] text-sm font-semibold uppercase tracking-wider">
            {t('reelsSection.kicker')}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#2C4A3B] mt-3 mb-4">
            {t('reelsSection.title')}
          </h2>
          <div className="w-20 h-1 bg-[#D4A056] mx-auto rounded-full mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">{t('reelsSection.lead')}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-5 mb-10">
          {reels.map((r, idx) => (
            <ReelTile key={r.key} reel={r} onOpen={() => open(idx)} />
          ))}
        </div>

        <div className="text-center">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#2C4A3B] text-white px-7 py-3.5 rounded-lg font-bold shadow-lg hover:bg-[#1a2b23] hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            <Instagram size={18} />
            {t('reelsSection.cta')}
            <ArrowRight size={16} />
          </a>
        </div>
      </div>

      {openIndex !== null && <ReelLightbox index={openIndex} musicRef={musicRef} onClose={close} onStep={step} />}
    </section>
  );
};

export default Reels;
