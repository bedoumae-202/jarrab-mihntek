import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { SpecialtyIcon } from './SpecialtyIcon';
import type { Specialty } from './data';

type Lang = 'ar' | 'en' | 'fr';

type Props = {
  specialties: Specialty[];
  lang: Lang;
  onSelect: (s: Specialty) => void;
  musicPlaying: boolean;
  onToggleMusic: () => void;
};

const MUSIC_LABEL: Record<Lang, { play: string; pause: string }> = {
  ar: { play: 'تشغيل موسيقى هادئة', pause: 'إيقاف الموسيقى' },
  fr: { play: 'Musique douce', pause: 'Couper le son' },
  en: { play: 'Calm ambient music', pause: 'Pause music' },
};

/**
 * Interactive planetary constellation: the official Jarrab Mihntek logo
 * glows softly at the center while all 9 specialty emblems orbit along
 * dual celestial rings, staying perfectly upright and clickable.
 */
export function LogoOrbit({ specialties, lang, onSelect, musicPlaying, onToggleMusic }: Props) {
  const innerPlanets = specialties.slice(0, 4);
  const outerPlanets = specialties.slice(4, 9);
  const label = MUSIC_LABEL[lang];

  return (
    <div className="hero-visual orbit-stage">
      <div className="solar-system" role="region" aria-label="Jarrab Mihntek career constellation">
        {/* Ambient breathing sun halo */}
        <div className="hero-halo solar-halo" />
        <div className="celestial-dust" aria-hidden="true">
          <i className="star s1" />
          <i className="star s2" />
          <i className="star s3" />
          <i className="star s4" />
          <i className="star s5" />
          <i className="star s6" />
        </div>

        {/* Decorative faint outer horizon ring */}
        <div className="orbit-ring orbit-ring-halo" aria-hidden="true" />

        {/* Outer orbit ring (5 planets, counter-clockwise) */}
        <div className="orbit-ring orbit-ring-outer" aria-hidden="true" />
        <div className="orbit-track orbit-track-outer">
          {outerPlanets.map((s, idx) => {
            const angle = (360 / outerPlanets.length) * idx;
            return (
              <div
                key={s.id}
                className="planet-spoke planet-spoke-outer"
                style={{ '--angle': `${angle}deg`, '--accent': s.color } as React.CSSProperties}
              >
                <button
                  type="button"
                  className="planet-btn planet-upright-outer"
                  onClick={() => onSelect(s)}
                  aria-label={s[lang]}
                  title={s[lang]}
                >
                  <span className="planet-glow" />
                  <SpecialtyIcon id={s.id} color={s.color} size={36} variant="compact" />
                  <span className="planet-tooltip">{s[lang]}</span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Inner orbit ring (4 planets, clockwise) */}
        <div className="orbit-ring orbit-ring-inner" aria-hidden="true" />
        <div className="orbit-track orbit-track-inner">
          {innerPlanets.map((s, idx) => {
            const angle = (360 / innerPlanets.length) * idx + 45;
            return (
              <div
                key={s.id}
                className="planet-spoke planet-spoke-inner"
                style={{ '--angle': `${angle}deg`, '--accent': s.color } as React.CSSProperties}
              >
                <button
                  type="button"
                  className="planet-btn planet-upright-inner"
                  onClick={() => onSelect(s)}
                  aria-label={s[lang]}
                  title={s[lang]}
                >
                  <span className="planet-glow" />
                  <SpecialtyIcon id={s.id} color={s.color} size={34} variant="compact" />
                  <span className="planet-tooltip">{s[lang]}</span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Center Sun: Exact Official Jarrab Mihntek Logo */}
        <div className="logo-sun">
          <img
            className="solar-logo"
            src="./jarrab-mihntek-logo.webp"
            alt="Jarrab Mihntek — جرب مهنتك"
          />
        </div>
      </div>

      {/* Sleek ambient sound toggle beneath the orbital stage */}
      <button
        type="button"
        className={`ambient-pill ${musicPlaying ? 'is-playing' : ''}`}
        onClick={onToggleMusic}
        aria-pressed={musicPlaying}
      >
        <span className="ambient-icon">
          {musicPlaying ? <Volume2 size={15} /> : <VolumeX size={15} />}
        </span>
        <span className="ambient-bars" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
        <span>{musicPlaying ? label.pause : label.play}</span>
      </button>
    </div>
  );
}
