import { useEffect, useState } from 'react';
import { ASSETS } from '../data/catalog';
import type { Article, ArtworkVariant, MetalOption } from '../types';

function getMetalGradientStops(metal?: MetalOption) {
  switch (metal) {
    case 'Platinum':
    case '18K White Gold':
      return { hi: '#F5F4F0', mid: '#D1CEC7', lo: '#8E8A82' };
    case '18K Rose Gold':
      return { hi: '#F2D2C4', mid: '#D7A48E', lo: '#9E6E5B' };
    case '18K Yellow Gold':
    default:
      return { hi: '#F1DCAA', mid: '#C6A46A', lo: '#8B6D3D' };
  }
}

export function ResilientImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fetchPriority,
}: {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}) {
  const [attempt, setAttempt] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setAttempt(0);
    setFailed(false);
  }, [src]);

  const effectiveSrc =
    attempt === 0
      ? src
      : `${src}${src.includes('?') ? '&' : '?'}retry=${attempt}`;

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-[#EAE2D6] text-[#2C221E]/60 ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12 text-[#C6A46A]">
          <polygon points="32,8 52,22 32,56 12,22" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <line x1="12" y1="22" x2="52" y2="22" stroke="currentColor" strokeWidth="1.2" />
          <polyline points="22,8 19,22 32,56 45,22 42,8" stroke="currentColor" strokeWidth="1" opacity="0.7" />
        </svg>
      </div>
    );
  }

  return (
    <img
      src={effectiveSrc}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => {
        if (attempt < 3) {
          const delay = 400 + attempt * 600 + Math.floor(Math.random() * 250);
          window.setTimeout(() => setAttempt((a) => a + 1), delay);
        } else {
          setFailed(true);
        }
      }}
      className={className}
    />
  );
}

export function ProductVisual({
  variant,
  imageUrl,
  alt,
  metal,
  className = 'w-full h-full',
  loading = 'lazy',
}: {
  variant: ArtworkVariant;
  imageUrl?: string;
  alt: string;
  metal?: MetalOption;
  className?: string;
  loading?: 'eager' | 'lazy';
}) {
  if (imageUrl) {
    return <ResilientImage src={imageUrl} alt={alt} className={`${className} object-cover`} loading={loading} />;
  }
  if (variant === 'photo-ring-emerald') {
    return <ResilientImage src={ASSETS.categoryRing} alt={alt} className={`${className} object-cover`} loading={loading} />;
  }
  if (variant === 'photo-pendant-pear') {
    return <ResilientImage src={ASSETS.categoryPendant} alt={alt} className={`${className} object-cover`} loading={loading} />;
  }
  if (variant === 'photo-earrings-round') {
    return <ResilientImage src={ASSETS.categoryEarrings} alt={alt} className={`${className} object-cover`} loading={loading} />;
  }
  if (variant === 'photo-bracelet-tennis') {
    return <ResilientImage src={ASSETS.categoryBracelet} alt={alt} className={`${className} object-cover`} loading={loading} />;
  }

  const gradId = `rgd-m-${variant}`;
  const bgId = `rgd-bg-${variant}`;
  const stoneId = `rgd-st-${variant}`;
  const effectiveMetal: MetalOption =
    metal ??
    (variant === 'plate-oval-halo' || variant === 'plate-cushion-underhalo' || variant === 'plate-princess-solitaire'
      ? 'Platinum'
      : variant === 'plate-pear-toietmoi'
        ? '18K Rose Gold'
        : '18K Yellow Gold');
  const stops = getMetalGradientStops(effectiveMetal);
  const isEmeraldGem = variant === 'plate-gemstone-emerald';

  return (
    <div
      className={`relative overflow-hidden bg-[#EDE5D9] ${className}`}
      role="img"
      aria-label={alt}
    >
      <svg viewBox="0 0 400 400" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id={bgId} cx="45%" cy="38%" r="72%">
            <stop offset="0%" stopColor="#FAF7F1" />
            <stop offset="58%" stopColor="#ECE3D5" />
            <stop offset="100%" stopColor="#DFD3C2" />
          </radialGradient>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={stops.hi} />
            <stop offset="48%" stopColor={stops.mid} />
            <stop offset="100%" stopColor={stops.lo} />
          </linearGradient>
          <linearGradient id={stoneId} x1="15%" y1="0%" x2="85%" y2="100%">
            {isEmeraldGem ? (
              <>
                <stop offset="0%" stopColor="#4F936F" />
                <stop offset="42%" stopColor="#265A40" />
                <stop offset="78%" stopColor="#1B3E2D" />
                <stop offset="100%" stopColor="#3B7B5A" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="30%" stopColor="#EAE6DF" />
                <stop offset="58%" stopColor="#FFFFFF" />
                <stop offset="82%" stopColor="#D6D1C8" />
                <stop offset="100%" stopColor="#F9F7F3" />
              </>
            )}
          </linearGradient>
        </defs>

        <rect width="400" height="400" fill={`url(#${bgId})`} />
        {/* Soft travertine architectural plane */}
        <path d="M0 292 L400 258 L400 400 L0 400 Z" fill="#E3D8C8" opacity="0.72" />
        <line x1="0" y1="292" x2="400" y2="258" stroke="#F8F5EF" strokeWidth="1.5" opacity="0.8" />
        {/* Sunlight diagonal veil */}
        <polygon points="0,0 185,0 320,400 40,400" fill="#FFFFFF" opacity="0.16" />

        {variant === 'plate-oval-halo' && (
          <g transform="translate(200 205)">
            <ellipse cx="0" cy="48" rx="64" ry="70" fill="none" stroke={`url(#${gradId})`} strokeWidth="13" />
            <ellipse cx="0" cy="48" rx="58" ry="64" fill="none" stroke="#F8F5EF" strokeWidth="1.4" opacity="0.55" />
            {/* Halo ring */}
            <ellipse cx="0" cy="-34" rx="46" ry="56" fill={`url(#${gradId})`} />
            <ellipse cx="0" cy="-34" rx="40" ry="50" fill="#F8F5EF" stroke="#B6ADA0" strokeWidth="1" strokeDasharray="4 4" />
            <ellipse cx="0" cy="-34" rx="31" ry="40" fill={`url(#${stoneId})`} stroke="#9E968A" strokeWidth="1.2" />
            <polygon points="0,-70 18,-52 24,-34 18,-16 0,2 -18,-16 -24,-34 -18,-52" fill="#FFFFFF" opacity="0.55" />
            <line x1="-22" y1="-34" x2="22" y2="-34" stroke="#C5BFB5" strokeWidth="0.9" />
            <line x1="0" y1="-68" x2="0" y2="0" stroke="#C5BFB5" strokeWidth="0.9" />
          </g>
        )}

        {variant === 'plate-radiant-pendant' && (
          <g>
            <path d="M98 0 Q192 146 200 186" fill="none" stroke={`url(#${gradId})`} strokeWidth="3.2" />
            <path d="M302 0 Q208 146 200 186" fill="none" stroke={`url(#${gradId})`} strokeWidth="3.2" />
            <g transform="translate(200 228)">
              <rect x="-8" y="-58" width="16" height="24" rx="6" fill={`url(#${gradId})`} />
              <polygon points="-24,-40 24,-40 36,-28 36,28 24,40 -24,40 -36,28 -36,-28" fill={`url(#${gradId})`} />
              <polygon points="-20,-35 20,-35 30,-25 30,25 20,35 -20,35 -30,25 -30,-25" fill={`url(#${stoneId})`} stroke="#B8B0A4" strokeWidth="1" />
              <polygon points="-14,-22 14,-22 18,-14 18,14 14,22 -14,22 -18,14 -18,-14" fill="#FFFFFF" opacity="0.62" />
              <line x1="-28" y1="-26" x2="28" y2="26" stroke="#CFC8BD" strokeWidth="0.9" />
              <line x1="28" y1="-26" x2="-28" y2="26" stroke="#CFC8BD" strokeWidth="0.9" />
            </g>
          </g>
        )}

        {variant === 'plate-round-trilogy' && (
          <g transform="translate(200 206)">
            <ellipse cx="0" cy="48" rx="70" ry="66" fill="none" stroke={`url(#${gradId})`} strokeWidth="14" />
            {/* Left diamond */}
            <circle cx="-48" cy="-14" r="24" fill={`url(#${gradId})`} />
            <circle cx="-48" cy="-14" r="20" fill={`url(#${stoneId})`} stroke="#A6A096" strokeWidth="1" />
            <polygon points="-48,-31 -34,-21 -38,-4 -58,-4 -62,-21" fill="#FFFFFF" opacity="0.55" />
            {/* Right diamond */}
            <circle cx="48" cy="-14" r="24" fill={`url(#${gradId})`} />
            <circle cx="48" cy="-14" r="20" fill={`url(#${stoneId})`} stroke="#A6A096" strokeWidth="1" />
            <polygon points="48,-31 62,-21 58,-4 38,-4 34,-21" fill="#FFFFFF" opacity="0.55" />
            {/* Center diamond */}
            <circle cx="0" cy="-24" r="34" fill={`url(#${gradId})`} />
            <circle cx="0" cy="-24" r="29" fill={`url(#${stoneId})`} stroke="#9E978D" strokeWidth="1.2" />
            <polygon points="0,-49 18,-37 22,-18 11,-2 -11,-2 -22,-18 -18,-37" fill="#FFFFFF" opacity="0.65" />
            <circle cx="0" cy="-24" r="14" fill="none" stroke="#CCC6BC" strokeWidth="1" />
          </g>
        )}

        {variant === 'plate-pear-toietmoi' && (
          <g transform="translate(200 204)">
            <ellipse cx="0" cy="48" rx="68" ry="66" fill="none" stroke={`url(#${gradId})`} strokeWidth="12" />
            {/* Left angled pear */}
            <g transform="translate(-26 -24) rotate(-22)">
              <path d="M0 -42 C24 -8 30 14 26 28 C21 40 12 44 0 44 C-12 44 -21 40 -26 28 C-30 14 -24 -8 0 -42 Z" fill={`url(#${gradId})`} />
              <path d="M0 -35 C20 -6 24 12 21 24 C17 34 10 38 0 38 C-10 38 -17 34 -21 24 C-24 12 -20 -6 0 -35 Z" fill={`url(#${stoneId})`} stroke="#ABA398" strokeWidth="1" />
              <path d="M0 -24 C12 -2 14 14 0 26 C-14 14 -12 -2 0 -24 Z" fill="#FFFFFF" opacity="0.58" />
            </g>
            {/* Right heart silhouette */}
            <g transform="translate(28 -16) rotate(18)">
              <path d="M0 36 C-26 16 -36 -2 -34 -16 C-31 -30 -18 -36 -7 -26 L0 -18 L7 -26 C18 -36 31 -30 34 -16 C36 -2 26 16 0 36 Z" fill={`url(#${gradId})`} />
              <path d="M0 29 C-21 12 -29 -2 -27 -13 C-25 -24 -15 -28 -6 -20 L0 -13 L6 -20 C15 -28 25 -24 27 -13 C29 -2 21 12 0 29 Z" fill={`url(#${stoneId})`} stroke="#ABA398" strokeWidth="1" />
            </g>
          </g>
        )}

        {variant === 'plate-marquise-sidestone' && (
          <g transform="translate(200 206)">
            <ellipse cx="0" cy="48" rx="68" ry="66" fill="none" stroke={`url(#${gradId})`} strokeWidth="13" />
            {/* Side pavé highlights */}
            {[-58, -46, -34, 34, 46, 58].map((x) => (
              <circle key={x} cx={x} cy={Math.abs(x) * 0.44 - 6} r="5.5" fill="#FBF9F5" stroke="#B7AEA1" strokeWidth="1" />
            ))}
            {/* Marquise center */}
            <g transform="translate(0 -24)">
              <path d="M0 -56 C36 -26 36 26 0 56 C-36 26 -36 -26 0 -56 Z" fill={`url(#${gradId})`} />
              <path d="M0 -49 C29 -22 29 22 0 49 C-29 22 -29 -22 0 -49 Z" fill={`url(#${stoneId})`} stroke="#A69F95" strokeWidth="1.2" />
              <path d="M0 -34 C16 -14 16 14 0 34 C-16 14 -16 -14 0 -34 Z" fill="#FFFFFF" opacity="0.6" />
              <line x1="0" y1="-49" x2="0" y2="49" stroke="#C5BEB4" strokeWidth="0.9" />
            </g>
          </g>
        )}

        {variant === 'plate-cushion-underhalo' && (
          <g transform="translate(200 204)">
            <ellipse cx="0" cy="54" rx="70" ry="62" fill="none" stroke={`url(#${gradId})`} strokeWidth="14" />
            {/* Hidden under halo collar */}
            <rect x="-46" y="-4" width="92" height="14" rx="7" fill={`url(#${gradId})`} />
            {[-34, -22, -10, 2, 14, 26, 36].map((x) => (
              <circle key={x} cx={x} cy="3" r="3.4" fill="#FFFFFF" opacity="0.92" />
            ))}
            {/* Cushion stone */}
            <rect x="-42" y="-70" width="84" height="72" rx="22" fill={`url(#${gradId})`} />
            <rect x="-36" y="-64" width="72" height="60" rx="18" fill={`url(#${stoneId})`} stroke="#A7A096" strokeWidth="1.2" />
            <rect x="-21" y="-50" width="42" height="32" rx="10" fill="#FFFFFF" opacity="0.6" />
            <line x1="-30" y1="-56" x2="30" y2="-12" stroke="#CFC9BF" strokeWidth="0.9" />
            <line x1="30" y1="-56" x2="-30" y2="-12" stroke="#CFC9BF" strokeWidth="0.9" />
          </g>
        )}

        {variant === 'plate-gemstone-emerald' && (
          <g transform="translate(200 204)">
            <ellipse cx="0" cy="52" rx="70" ry="64" fill="none" stroke={`url(#${gradId})`} strokeWidth="14" />
            {/* Tapered diamond side baguettes */}
            <polygon points="-64,-24 -38,-32 -38,-4 -64,-8" fill="#F8F6F2" stroke="#B7AEA1" strokeWidth="1" />
            <polygon points="64,-24 38,-32 38,-4 64,-8" fill="#F8F6F2" stroke="#B7AEA1" strokeWidth="1" />
            {/* Deep green emerald center */}
            <polygon points="-24,-66 24,-66 38,-52 38,6 24,20 -24,20 -38,6 -38,-52" fill={`url(#${gradId})`} />
            <polygon points="-20,-60 20,-60 32,-48 32,2 20,14 -20,14 -32,2 -32,-48" fill={`url(#${stoneId})`} stroke="#173527" strokeWidth="1.2" />
            <polygon points="-13,-47 13,-47 21,-39 21,-7 13,1 -13,1 -21,-7 -21,-39" fill="#63AA85" opacity="0.45" />
            <polygon points="-9,-37 9,-37 12,-33 12,-14 9,-10 -9,-10 -12,-14 -12,-33" fill="#B6E1C8" opacity="0.32" />
          </g>
        )}

        {variant === 'plate-princess-solitaire' && (
          <g transform="translate(200 206)">
            <ellipse cx="0" cy="50" rx="68" ry="64" fill="none" stroke={`url(#${gradId})`} strokeWidth="13" />
            <rect x="-40" y="-58" width="80" height="80" rx="3" fill={`url(#${gradId})`} />
            <rect x="-34" y="-52" width="68" height="68" fill={`url(#${stoneId})`} stroke="#A8A197" strokeWidth="1.2" />
            <line x1="-34" y1="-52" x2="34" y2="16" stroke="#C5BEB4" strokeWidth="1.1" />
            <line x1="34" y1="-52" x2="-34" y2="16" stroke="#C5BEB4" strokeWidth="1.1" />
            <polygon points="0,-42 24,-18 0,6 -24,-18" fill="#FFFFFF" opacity="0.58" />
            {/* Corner prongs */}
            <circle cx="-36" cy="-54" r="5" fill={`url(#${gradId})`} />
            <circle cx="36" cy="-54" r="5" fill={`url(#${gradId})`} />
            <circle cx="-36" cy="18" r="5" fill={`url(#${gradId})`} />
            <circle cx="36" cy="18" r="5" fill={`url(#${gradId})`} />
          </g>
        )}
      </svg>
    </div>
  );
}

export function ArticleVisual({
  visualId,
  imageUrl,
  alt,
}: {
  visualId: Article['visualId'];
  imageUrl?: string;
  alt: string;
}) {
  if (imageUrl) {
    return <ResilientImage src={imageUrl} alt={alt} className="w-full h-full object-cover" loading="lazy" />;
  }

  const palettes: Record<Article['visualId'], { bg: string; surface: string; accent: string }> = {
    'guide-4cs': { bg: '#EAE2D6', surface: '#F8F5EF', accent: '#C6A46A' },
    'natural-lab': { bg: '#382B25', surface: '#2C221E', accent: '#C6A46A' },
    'ring-settings': { bg: '#F1E9DC', surface: '#E2D6C5', accent: '#2C221E' },
    'diamond-shapes': { bg: '#E6DDD0', surface: '#F8F5EF', accent: '#C6A46A' },
    'bespoke-process': { bg: '#2C221E', surface: '#382B25', accent: '#C6A46A' },
    'care-storage': { bg: '#EFE7DA', surface: '#FAF7F1', accent: '#A6834D' },
  };
  const p = palettes[visualId];

  return (
    <div className="w-full h-full overflow-hidden" style={{ backgroundColor: p.bg }} role="img" aria-label={alt}>
      <svg viewBox="0 0 400 260" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="260" fill={p.bg} />
        <circle cx="200" cy="130" r="56" fill={p.surface} opacity="0.6" />
        <polygon points="200,82 240,130 200,178 160,130" fill="none" stroke={p.accent} strokeWidth="1.6" />
      </svg>
    </div>
  );
}

export function StoryCraftVisual() {
  return (
    <div className="relative aspect-[4/3] md:aspect-[16/9] md:max-h-[460px] lg:max-h-[500px] w-full overflow-hidden rounded-2xl bg-[#EAE2D6]">
      <ResilientImage
        src={ASSETS.editorialStory}
        alt="Jeweller carefully adjusting a diamond ring at the workbench — GrtACarat"
        className="w-full h-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-tr from-[#2C221E]/18 via-transparent to-transparent pointer-events-none" />
    </div>
  );
}

export function LabGrownFeatureVisual() {
  return (
    <div className="relative aspect-[4/3] md:aspect-[16/9] md:max-h-[460px] lg:max-h-[500px] w-full overflow-hidden rounded-2xl bg-[#2C221E]">
      <ResilientImage
        src={ASSETS.editorialLabGrown}
        alt="Tweezers holding finely cut loose diamonds — Modern Diamond Innovation"
        className="w-full h-full object-cover"
        loading="lazy"
      />
    </div>
  );
}
