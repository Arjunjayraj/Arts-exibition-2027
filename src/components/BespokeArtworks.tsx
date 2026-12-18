import React, { useState } from 'react';
import { Palette } from 'lucide-react';
import { ArtworkItem, BespokeArtworkKey } from '../data/exhibitionData';

interface BespokeSvgProps {
  variant: BespokeArtworkKey;
  className?: string;
}

export const BespokeArtworkCanvas: React.FC<BespokeSvgProps> = ({
  variant,
  className = 'w-full h-full',
}) => {
  switch (variant) {
    case 'silent-bloom':
      return (
        <svg
          viewBox="0 0 600 600"
          className={className}
          role="img"
          aria-label="Silent Bloom botanical oil painting"
        >
          <defs>
            <linearGradient id="sb-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#B8BDA9" />
              <stop offset="55%" stopColor="#9DA38E" />
              <stop offset="100%" stopColor="#7C836E" />
            </linearGradient>
            <radialGradient id="sb-light" cx="0.32" cy="0.28" r="0.65">
              <stop offset="0%" stopColor="#F7F4ED" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#7C836E" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="sb-vase" x1="0" y1="0" x2="1" y2="0.4">
              <stop offset="0%" stopColor="#C97B5E" />
              <stop offset="48%" stopColor="#A65539" />
              <stop offset="100%" stopColor="#6D331E" />
            </linearGradient>
            <filter id="sb-linen">
              <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" result="noise" />
              <feColorMatrix type="saturate" values="0.1" />
              <feBlend in="SourceGraphic" in2="noise" mode="multiply" />
            </filter>
          </defs>
          <rect width="600" height="600" fill="url(#sb-bg)" />
          <rect width="600" height="600" fill="url(#sb-light)" />
          {/* Table surface */}
          <path d="M0 445 Q300 432 600 448 L600 600 L0 600 Z" fill="#E3DACB" />
          <path d="M0 445 Q300 432 600 448" stroke="#8C7A68" strokeWidth="1.5" fill="none" opacity="0.5" />
          {/* Soft shadow under vessel */}
          <ellipse cx="330" cy="492" rx="115" ry="22" fill="#4E4A3E" opacity="0.22" />
          {/* Stems */}
          <path d="M292 315 C280 245 250 180 225 130" stroke="#4D5441" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M302 315 C304 230 315 160 335 102" stroke="#3E4434" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <path d="M312 318 C340 250 378 205 415 165" stroke="#535A45" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M296 318 C258 265 215 235 178 215" stroke="#5E6550" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* Dried wild poppy petals & seed pods */}
          <g opacity="0.95">
            <path d="M225 130 C196 108 188 142 214 156 C236 168 250 144 225 130 Z" fill="#FBF8F1" />
            <path d="M225 130 C248 106 266 126 244 148" fill="#E8DFCF" />
            <circle cx="226" cy="136" r="7" fill="#5A3C2C" />

            <path d="M335 102 C306 72 294 112 325 128 C355 142 368 112 335 102 Z" fill="#FFFDF8" />
            <path d="M335 102 C362 78 380 105 352 126" fill="#EDE4D4" />
            <circle cx="337" cy="108" r="8" fill="#4A3022" />

            <path d="M415 165 C392 146 388 178 412 186 C432 192 438 172 415 165 Z" fill="#F4EDE0" />
            <circle cx="414" cy="171" r="6" fill="#634230" />

            <ellipse cx="176" cy="212" rx="14" ry="18" transform="rotate(-35 176 212)" fill="#C5A46D" opacity="0.85" />
          </g>
          {/* Unglazed Terracotta Vessel */}
          <path
            d="M258 310 L342 310 L334 340 C376 372 386 435 354 486 L246 486 C214 435 224 372 266 340 Z"
            fill="url(#sb-vase)"
          />
          <ellipse cx="300" cy="310" rx="42" ry="9" fill="#7B3B24" />
          <path d="M266 342 Q300 352 334 342" stroke="#DFA186" strokeWidth="1.5" fill="none" opacity="0.45" />
          <rect width="600" height="600" fill="#F7F4ED" opacity="0.06" filter="url(#sb-linen)" />
        </svg>
      );

    case 'beyond-the-horizon':
      return (
        <svg
          viewBox="0 0 900 600"
          className={className}
          role="img"
          aria-label="Beyond the Horizon mountain ridges and mist oil painting"
        >
          <defs>
            <linearGradient id="bh-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5EFE3" />
              <stop offset="55%" stopColor="#E6DAC6" />
              <stop offset="100%" stopColor="#D7C4A8" />
            </linearGradient>
            <linearGradient id="bh-gold" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#C5A46D" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#DFBA74" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#C5A46D" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="bh-mist" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F7F4ED" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#F7F4ED" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="900" height="600" fill="url(#bh-sky)" />
          {/* Distant horizon gold glow */}
          <ellipse cx="520" cy="238" rx="340" ry="60" fill="url(#bh-gold)" />
          {/* Far mountain range */}
          <path
            d="M0 285 Q125 220 265 252 T545 215 T815 248 L900 232 L900 600 L0 600 Z"
            fill="#A4A995"
            opacity="0.65"
          />
          {/* Gold crest highlight */}
          <path
            d="M360 236 Q465 204 565 216 T780 245"
            stroke="#D7B26D"
            strokeWidth="4"
            fill="none"
            opacity="0.85"
          />
          {/* Ivory valley mist */}
          <rect y="255" width="900" height="120" fill="url(#bh-mist)" />
          {/* Midground ridge */}
          <path
            d="M0 370 C180 310 310 355 480 328 C640 302 745 342 900 310 L900 600 L0 600 Z"
            fill="#766E5E"
            opacity="0.85"
          />
          {/* Foreground earth ridge */}
          <path
            d="M0 455 C210 412 420 468 620 432 C760 408 845 430 900 440 L900 600 L0 600 Z"
            fill="#3B3630"
          />
          {/* Subtle cold-wax palette knife strokes */}
          <path d="M120 490 L380 482" stroke="#8F4C33" strokeWidth="6" strokeLinecap="round" opacity="0.55" />
          <path d="M480 520 L790 508" stroke="#C5A46D" strokeWidth="5" strokeLinecap="round" opacity="0.38" />
          <path d="M70 545 L290 540" stroke="#F7F4ED" strokeWidth="3" strokeLinecap="round" opacity="0.22" />
        </svg>
      );

    case 'fragments-of-life':
      return (
        <svg
          viewBox="0 0 600 800"
          className={className}
          role="img"
          aria-label="Fragments of Life mixed media architectural painting"
        >
          <defs>
            <linearGradient id="fl-canvas" x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0%" stopColor="#EFE9DC" />
              <stop offset="100%" stopColor="#D6C9B6" />
            </linearGradient>
            <linearGradient id="fl-terra" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#B66B50" />
              <stop offset="100%" stopColor="#7C3C26" />
            </linearGradient>
          </defs>
          <rect width="600" height="800" fill="url(#fl-canvas)" />
          {/* Architectural raw linen blocks */}
          <rect x="48" y="62" width="230" height="330" fill="#E3D7C3" />
          <rect x="296" y="110" width="246" height="270" fill="#2A2826" />
          <rect x="85" y="340" width="335" height="215" fill="url(#fl-terra)" opacity="0.92" />
          <rect x="235" y="490" width="295" height="245" fill="#464A3B" opacity="0.88" />
          <rect x="52" y="565" width="168" height="175" fill="#FBF8F1" opacity="0.85" />
          {/* Palette-knife impasto ridges */}
          <path d="M110 210 L460 198" stroke="#F7F4ED" strokeWidth="14" opacity="0.7" />
          <path d="M160 445 L490 438" stroke="#252525" strokeWidth="10" opacity="0.45" />
          {/* Delicate antique gold leaf fragments */}
          <polygon points="278,245 335,232 325,295 270,288" fill="#D4AE6A" opacity="0.9" />
          <polygon points="365,392 435,384 422,425 352,418" fill="#C5A46D" opacity="0.85" />
          <polygon points="180,552 222,548 214,588 172,580" fill="#DFBC7A" opacity="0.9" />
          {/* Charcoal architectural lines */}
          <line x1="278" y1="62" x2="278" y2="735" stroke="#252525" strokeWidth="2" opacity="0.55" />
          <line x1="48" y1="340" x2="542" y2="340" stroke="#252525" strokeWidth="1.5" opacity="0.45" />
        </svg>
      );

    case 'the-last-sunset':
      return (
        <svg
          viewBox="0 0 800 600"
          className={className}
          role="img"
          aria-label="The Last Sunset coastal twilight oil painting"
        >
          <defs>
            <linearGradient id="ls-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#262426" />
              <stop offset="38%" stopColor="#7C3424" />
              <stop offset="68%" stopColor="#C85B3B" />
              <stop offset="88%" stopColor="#E49F5D" />
              <stop offset="100%" stopColor="#2B2725" />
            </linearGradient>
            <radialGradient id="ls-sun" cx="0.55" cy="0.62" r="0.35">
              <stop offset="0%" stopColor="#FFF0C2" stopOpacity="0.9" />
              <stop offset="45%" stopColor="#DA7947" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#7C3424" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="600" fill="url(#ls-sky)" />
          <rect width="800" height="600" fill="url(#ls-sun)" />
          {/* Sweeping twilight cloud bands */}
          <path d="M0 140 Q260 110 520 155 T800 130 L800 205 Q520 190 250 220 T0 195 Z" fill="#1F1D1F" opacity="0.6" />
          <path d="M60 275 Q340 245 640 285 L800 275 L800 325 Q480 315 160 335 Z" fill="#8F3B24" opacity="0.55" />
          {/* Horizon sea band */}
          <rect y="395" width="800" height="205" fill="#232022" />
          {/* Water reflection streaks */}
          <path d="M360 412 L520 412" stroke="#E5A260" strokeWidth="5" opacity="0.85" />
          <path d="M320 432 L560 432" stroke="#C85B3B" strokeWidth="4" opacity="0.7" />
          <path d="M385 454 L495 454" stroke="#F7D294" strokeWidth="3" opacity="0.65" />
          <path d="M295 480 L585 480" stroke="#8F3B24" strokeWidth="4" opacity="0.55" />
          {/* Coastal headland silhouette */}
          <path d="M0 398 L245 398 L195 362 L95 352 L0 368 Z" fill="#161415" />
        </svg>
      );

    case 'colours-of-solitude':
      return (
        <svg
          viewBox="0 0 600 900"
          className={className}
          role="img"
          aria-label="Colours of Solitude sunlit interior painting"
        >
          <defs>
            <linearGradient id="cs-wall" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ECE6D9" />
              <stop offset="100%" stopColor="#D8D2C2" />
            </linearGradient>
            <linearGradient id="cs-sunbeam" x1="0" y1="0" x2="1" y2="0.8">
              <stop offset="0%" stopColor="#FFFDF7" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#EDE2C8" stopOpacity="0.35" />
            </linearGradient>
          </defs>
          <rect width="600" height="900" fill="url(#cs-wall)" />
          {/* Quiet sage room wall */}
          <rect x="0" y="0" width="220" height="720" fill="#A4A995" opacity="0.45" />
          {/* Diagonal window light beam across room */}
          <polygon points="180,0 560,0 600,680 120,820" fill="url(#cs-sunbeam)" />
          {/* Window frame shadow */}
          <path d="M165 110 L410 110 L410 520 L165 520 Z" fill="none" stroke="#8A8273" strokeWidth="3" opacity="0.35" />
          <line x1="288" y1="110" x2="288" y2="520" stroke="#8A8273" strokeWidth="2.5" opacity="0.3" />
          <line x1="165" y1="315" x2="410" y2="315" stroke="#8A8273" strokeWidth="2.5" opacity="0.3" />
          {/* Linen-draped table / chair silhouette */}
          <path d="M155 585 Q265 568 380 588 L405 790 L135 790 Z" fill="#F7F4ED" />
          <path d="M155 585 Q265 568 380 588 L355 770 L280 770 Z" fill="#DDD5C5" opacity="0.65" />
          {/* Minimal terracotta bowl on linen */}
          <path d="M245 574 Q275 595 305 574 Z" fill="#B66B50" />
          {/* Floor shadow */}
          <polygon points="0,720 600,680 600,900 0,900" fill="#C9C0AE" opacity="0.55" />
        </svg>
      );

    case 'studio-workbench':
    default:
      return (
        <svg
          viewBox="0 0 800 600"
          className={className}
          role="img"
          aria-label="Aarav Menon studio workbench with wooden palette, mineral pigments, and natural brushes"
        >
          <defs>
            <linearGradient id="sw-wood" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#DECDBA" />
              <stop offset="100%" stopColor="#C1AB92" />
            </linearGradient>
            <linearGradient id="sw-palette" x1="0" y1="0" x2="1" y2="0.8">
              <stop offset="0%" stopColor="#9D7754" />
              <stop offset="100%" stopColor="#725034" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#sw-wood)" />
          {/* Corner of raw Belgian linen canvas */}
          <polygon points="0,0 380,0 310,250 0,295" fill="#F4EFE4" stroke="#B6A896" strokeWidth="3" />
          <path d="M35 55 Q160 85 245 140" stroke="#B66B50" strokeWidth="22" strokeLinecap="round" opacity="0.85" />
          <path d="M70 135 Q180 120 220 185" stroke="#C5A46D" strokeWidth="14" strokeLinecap="round" opacity="0.78" />
          {/* Wooden artist palette */}
          <path
            d="M270 320 C270 215 445 185 565 245 C670 298 665 445 555 495 C445 545 270 465 270 320 Z"
            fill="url(#sw-palette)"
          />
          <circle cx="345" cy="395" r="22" fill="#C9B49B" />
          {/* Pigment mounds on palette */}
          <ellipse cx="425" cy="260" rx="28" ry="18" fill="#8F4C33" />
          <ellipse cx="505" cy="282" rx="24" ry="16" fill="#C5A46D" />
          <ellipse cx="565" cy="338" rx="26" ry="19" fill="#444939" />
          <ellipse cx="542" cy="410" rx="30" ry="20" fill="#F7F4ED" />
          <ellipse cx="465" cy="442" rx="22" ry="15" fill="#2B3D54" />
          {/* Brushes */}
          <g transform="rotate(-24 640 180)">
            <rect x="590" y="65" width="10" height="230" rx="3" fill="#4A3423" />
            <rect x="589" y="295" width="12" height="32" fill="#C5B9A5" />
            <path d="M588 327 L602 327 L599 362 L591 362 Z" fill="#EFE8D8" />
          </g>
          <g transform="rotate(-14 685 210)">
            <rect x="650" y="85" width="8" height="215" rx="3" fill="#252525" />
            <rect x="649" y="300" width="10" height="28" fill="#C5B9A5" />
            <path d="M648 328 L660 328 L657 355 L651 355 Z" fill="#8F4C33" />
          </g>
          {/* Ceramic jar of linseed oil */}
          <circle cx="155" cy="455" r="56" fill="#EFE9DD" stroke="#9B8E7E" strokeWidth="2" />
          <circle cx="155" cy="455" r="38" fill="#D4B26A" opacity="0.65" />
        </svg>
      );
  }
};

interface ArtworkMediaProps {
  artwork: ArtworkItem;
  className?: string;
  imgClassName?: string;
}

export const ArtworkMedia: React.FC<ArtworkMediaProps> = ({
  artwork,
  className = '',
  imgClassName = 'w-full h-full object-cover',
}) => {
  const [hasError, setHasError] = useState(false);

  if (artwork.image && !hasError) {
    return (
      <img
        src={artwork.image}
        alt={artwork.alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`${imgClassName} ${className}`}
      />
    );
  }

  if (artwork.bespokeKey) {
    return (
      <div className={`w-full h-full bg-[#EDE9E0] ${className}`}>
        <BespokeArtworkCanvas variant={artwork.bespokeKey} className="w-full h-full object-cover" />
      </div>
    );
  }

  return (
    <div
      className={`w-full h-full bg-gradient-to-br from-[#EDE9E0] via-[#E4DDD0] to-[#D9C2BA] flex flex-col items-center justify-center p-6 text-center ${className}`}
    >
      <Palette className="w-7 h-7 text-[#8F4C33] mb-2" aria-hidden="true" />
      <span className="font-artwork text-lg tracking-wide text-[#252525] uppercase">
        {artwork.title}
      </span>
      <span className="text-xs text-[#53433E] mt-1">{artwork.medium}</span>
    </div>
  );
};
