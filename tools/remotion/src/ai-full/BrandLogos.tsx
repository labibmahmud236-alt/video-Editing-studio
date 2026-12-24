import React from 'react';
import { Img, staticFile } from 'remotion';
import { AnthropicLogoSvg, ClaudeLogoSvg, OpenAILogoSvg } from '../ai-intro/Primitives';
import { COLORS, FONTS } from '../ai-intro/tokens';

export type BrandKey =
  | 'openai'
  | 'anthropic'
  | 'claude'
  | 'google'
  | 'nvidia'
  | 'amd'
  | 'broadcom'
  | 'oracle'
  | 'microsoft'
  | 'tesla'
  | 'spacex'
  | 'x'
  | 'huggingface'
  | 'bitcoin'
  | 'softbank'
  | 'nasdaq'
  | 'reuters'
  | 'bloomberg'
  | 'ft'
  | 'sequoia'
  | 'eu'
  | 'lock'
  | 'shield'
  | 'capitol'
  | 'host'
  | 'wsj'
  | 'fed'
  | 'tsmc'
  | 'jpmorgan'
  | 'bd';

const SIMPLE_COLOR_MAP: Record<string, string> = {
  google: '#4285F4',
  nvidia: '#76B900',
  amd: '#111111',
  broadcom: '#CC092F',
  oracle: '#F80000',
  microsoft: '#00A4EF',
  tesla: '#CC0000',
  spacex: '#005288',
  x: '#111111',
  huggingface: '#FF9D00',
  bitcoin: '#F7931A',
};

const WORDMARK_BADGES: Record<string, { label: string; bg: string; fg: string }> = {
  wsj: { label: 'WSJ', bg: '#111111', fg: '#FFFFFF' },
  fed: { label: 'FED', bg: '#1B365D', fg: '#FFFFFF' },
  tsmc: { label: 'TSMC', bg: '#C62828', fg: '#FFFFFF' },
  jpmorgan: { label: 'J.P.Morgan', bg: '#1E1A16', fg: '#FFFFFF' },
  bd: { label: 'BD', bg: '#006A4E', fg: '#FFFFFF' },
};

export const BrandLogo: React.FC<{
  brand: BrandKey;
  size?: number;
  color?: string;
}> = ({ brand, size = 64, color }) => {
  if (brand === 'openai') return <OpenAILogoSvg size={size} color={color ?? '#111111'} />;
  if (brand === 'anthropic') return <AnthropicLogoSvg size={size} color={color ?? '#191918'} />;
  if (brand === 'claude') return <ClaudeLogoSvg size={size} color={color ?? COLORS.claudeTerra} />;

  // Custom crisp geometric icons for institutions/concepts
  if (brand === 'eu') {
    const stars = Array.from({ length: 12 }, (_, i) => {
      const a = (i * 30 - 90) * (Math.PI / 180);
      return { cx: 32 + Math.cos(a) * 19, cy: 32 + Math.sin(a) * 19 };
    });
    return (
      <svg width={size} height={size} viewBox="0 0 64 64">
        <rect width="64" height="64" rx="12" fill="#003399" />
        {stars.map((s, i) => (
          <circle key={i} cx={s.cx} cy={s.cy} r="2.7" fill="#FFCC00" />
        ))}
      </svg>
    );
  }

  if (brand === 'lock') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <path
          d="M20 28V20C20 13.37 25.37 8 32 8C38.63 8 44 13.37 44 20V28"
          stroke={color ?? COLORS.cobalt}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <rect x="13" y="28" width="38" height="28" rx="7" fill={color ?? COLORS.cobalt} />
        <circle cx="32" cy="40" r="4" fill="#FFFFFF" />
        <rect x="30.2" y="42" width="3.6" height="8" rx="1.8" fill="#FFFFFF" />
      </svg>
    );
  }

  if (brand === 'shield') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <path
          d="M32 6L52 14V31C52 44.5 43.2 54.8 32 58C20.8 54.8 12 44.5 12 31V14L32 6Z"
          fill={color ?? COLORS.emerald}
        />
        <path
          d="M23 32L29.5 38.5L42 25.5"
          stroke="#FFFFFF"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (brand === 'capitol') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <path d="M10 24L32 10L54 24H10Z" fill={color ?? COLORS.steelBlue} />
        <rect x="15" y="27" width="6" height="21" fill={color ?? COLORS.steelBlue} />
        <rect x="29" y="27" width="6" height="21" fill={color ?? COLORS.steelBlue} />
        <rect x="43" y="27" width="6" height="21" fill={color ?? COLORS.steelBlue} />
        <rect x="10" y="50" width="44" height="6" rx="2" fill={color ?? COLORS.steelBlue} />
      </svg>
    );
  }

  if (brand === 'host') {
    return (
      <div
        style={{
          width: size,
          height: size,
          borderRadius: '50%',
          background: `linear-gradient(135deg, ${COLORS.cobalt}, ${COLORS.purpleDark})`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#FFFFFF',
          fontFamily: FONTS.latinSans,
          fontSize: size * 0.42,
          fontWeight: 900,
          letterSpacing: '-0.03em',
          boxShadow: '0 10px 24px rgba(27,22,168,0.28)',
        }}
      >
        LM
      </div>
    );
  }

  if (WORDMARK_BADGES[brand]) {
    const b = WORDMARK_BADGES[brand];
    return (
      <div
        style={{
          height: size * 0.72,
          minWidth: size * 1.15,
          padding: '0 18px',
          borderRadius: 12,
          backgroundColor: b.bg,
          color: b.fg,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: FONTS.latinSans,
          fontSize: size * 0.34,
          fontWeight: 900,
          letterSpacing: '0.03em',
        }}
      >
        {brand === 'bd' ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: size * 0.3, height: size * 0.3, borderRadius: '50%', backgroundColor: '#F42A41' }} />
            <span>বাংলাদেশ</span>
          </div>
        ) : (
          b.label
        )}
      </div>
    );
  }

  // Wide editorial wordmark SVGs from Wikimedia Commons
  if (['softbank', 'nasdaq', 'reuters', 'bloomberg', 'ft', 'sequoia'].includes(brand)) {
    return (
      <Img
        src={staticFile(`logos/${brand}.svg`)}
        style={{
          height: size * 0.62,
          maxWidth: size * 1.9,
          objectFit: 'contain',
        }}
      />
    );
  }

  // Monochrome Simple Icons SVGs styled cleanly on a crisp tinted badge
  const tint = color ?? SIMPLE_COLOR_MAP[brand] ?? '#111111';
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.22,
        backgroundColor: '#FFFFFF',
        border: `2.5px solid ${tint}28`,
        boxShadow: '0 8px 20px rgba(18,18,16,0.08)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: size * 0.18,
      }}
    >
      <Img
        src={staticFile(`logos/${brand}.svg`)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
        }}
      />
    </div>
  );
};
