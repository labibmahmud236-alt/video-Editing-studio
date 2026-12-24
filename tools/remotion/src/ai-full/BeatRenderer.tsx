import React from 'react';
import { AbsoluteFill } from 'remotion';
import {
  EditorialGridCanvas,
  GlossySphere3D,
  Sparkle4Point,
} from '../ai-intro/Primitives';
import { COLORS, FONTS } from '../ai-intro/tokens';
import { BarItem, BeatLayout, CheckItem, LinePoint, TickerCard, VideoBeat } from './BeatTypes';
import { BrandKey, BrandLogo } from './BrandLogos';

const StaticDashedBox: React.FC<{
  padding?: string;
  bg?: string;
  borderColor?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ padding = '18px 42px', bg = 'rgba(255,255,255,0.48)', borderColor = '#2A2A28', style, children }) => {
  const h: React.CSSProperties = {
    position: 'absolute',
    width: 11,
    height: 11,
    backgroundColor: '#141414',
    borderRadius: 1,
  };
  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding,
        border: `2.5px dashed ${borderColor}`,
        backgroundColor: bg,
        ...style,
      }}
    >
      <div style={{ ...h, top: -6, left: -6 }} />
      <div style={{ ...h, top: -6, right: -6 }} />
      <div style={{ ...h, bottom: -6, left: -6 }} />
      <div style={{ ...h, bottom: -6, right: -6 }} />
      {children}
    </div>
  );
};

const StaticDottedRing: React.FC<{ size?: number; rotDeg?: number; children: React.ReactNode }> = ({
  size = 340,
  rotDeg = 0,
  children,
}) => (
  <div
    style={{
      position: 'relative',
      width: size,
      height: size,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ position: 'absolute', inset: 0, rotate: `${rotDeg}deg` }}
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={size / 2 - 4}
        fill="none"
        stroke="#232321"
        strokeWidth="2.8"
        strokeDasharray="10 9"
      />
    </svg>
    {children}
  </div>
);

const TONE_HEX = {
  amber: COLORS.amber,
  crimson: COLORS.crimsonBright,
  red: COLORS.crimsonBright,
  cobalt: COLORS.cobalt,
  emerald: COLORS.emerald,
  green: COLORS.emerald,
  steel: COLORS.steelBlue,
  purple: COLORS.purpleDark,
  neutral: COLORS.ink,
};

const BAR_GRADIENT: Record<BarItem['palette'], string> = {
  indigo: `linear-gradient(180deg, ${COLORS.indigo} 0%, ${COLORS.teal} 100%)`,
  amber: `linear-gradient(180deg, ${COLORS.amber} 0%, ${COLORS.magenta} 100%)`,
  crimson: `linear-gradient(180deg, #EF4444 0%, #B91C1C 100%)`,
  emerald: `linear-gradient(180deg, #10B981 0%, #047857 100%)`,
  purple: `linear-gradient(180deg, ${COLORS.purpleLight} 0%, ${COLORS.purpleDark} 100%)`,
  steel: `linear-gradient(180deg, #4B83B0 0%, #2C4E6B 100%)`,
};

const PILL_STYLES = {
  green: { bg: COLORS.emeraldSoft, fg: COLORS.emerald, bd: COLORS.emerald },
  emerald: { bg: COLORS.emeraldSoft, fg: COLORS.emerald, bd: COLORS.emerald },
  red: { bg: COLORS.crimsonSoft, fg: COLORS.crimson, bd: COLORS.crimson },
  crimson: { bg: COLORS.crimsonSoft, fg: COLORS.crimson, bd: COLORS.crimson },
  amber: { bg: '#FEF3C7', fg: '#B45309', bd: COLORS.amber },
  cobalt: { bg: '#E0E7FF', fg: COLORS.cobalt, bd: COLORS.cobalt },
  neutral: { bg: '#F3F2EE', fg: COLORS.inkSoft, bd: '#B8B5AD' },
};

const BrandRow: React.FC<{ brands?: BrandKey[]; size?: number }> = ({ brands, size = 62 }) => {
  if (!brands || brands.length === 0) return null;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 22, flexWrap: 'wrap', justifyContent: 'center' }}>
      {brands.map((b, i) => (
        <BrandLogo key={`${b}-${i}`} brand={b} size={size} />
      ))}
    </div>
  );
};

/* ---------- 1. CHAPTER TITLE BLOCK (Cobalt + 3D Lime Sphere) ---------- */
const ChapterView: React.FC<{ layout: Extract<BeatLayout, { kind: 'chapter' }> }> = ({ layout }) => (
  <EditorialGridCanvas variant="bright" arcStyle="none">
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: '0 140px' }}>
      <div
        style={{
          position: 'relative',
          backgroundColor: COLORS.cobalt,
          padding: '62px 96px',
          borderRadius: 12,
          boxShadow: '0 30px 72px rgba(27, 22, 168, 0.30)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
          maxWidth: 1460,
        }}
      >
        <div
          style={{
            padding: '8px 26px',
            borderRadius: 999,
            backgroundColor: 'rgba(255,255,255,0.16)',
            color: '#E8F7B2',
            fontFamily: FONTS.sansBn,
            fontSize: 28,
            fontWeight: 800,
            letterSpacing: '0.06em',
          }}
        >
          {layout.chapterNum} • {layout.eyebrow}
        </div>
        <div
          style={{
            fontFamily: FONTS.sansBn,
            fontSize: 82,
            fontWeight: 900,
            lineHeight: 1.24,
            color: COLORS.white,
            textAlign: 'center',
          }}
        >
          {layout.title}
        </div>
        {layout.subtitle && (
          <div
            style={{
              fontFamily: FONTS.serifItalicBn,
              fontStyle: 'italic',
              fontSize: 42,
              lineHeight: 1.32,
              color: 'rgba(255,255,255,0.88)',
              textAlign: 'center',
            }}
          >
            {layout.subtitle}
          </div>
        )}
        {layout.brands && layout.brands.length > 0 && (
          <div
            style={{
              marginTop: 12,
              padding: '14px 30px',
              borderRadius: 999,
              backgroundColor: 'rgba(255,255,255,0.94)',
              display: 'flex',
              alignItems: 'center',
              gap: 24,
            }}
          >
            {layout.brands.map((b, i) => (
              <BrandLogo key={i} brand={b} size={46} />
            ))}
          </div>
        )}
        <GlossySphere3D
          size={124}
          style={{ position: 'absolute', top: -50, right: -46 }}
        />
      </div>
    </AbsoluteFill>
  </EditorialGridCanvas>
);

/* ---------- 2. HERO STAT (Glowing Amber / Crimson / Cobalt Counter) ---------- */
const HeroStatView: React.FC<{ layout: Extract<BeatLayout, { kind: 'hero_stat' }>; idx: number; stage: 1 | 2 }> = ({ layout, idx, stage }) => {
  const tone = TONE_HEX[layout.statTone ?? 'amber'];
  const glow =
    layout.statTone === 'crimson'
      ? '0 0 38px rgba(220, 53, 34, 0.34)'
      : layout.statTone === 'cobalt'
        ? '0 0 34px rgba(27, 22, 168, 0.25)'
        : layout.statTone === 'emerald'
          ? '0 0 34px rgba(21, 128, 61, 0.28)'
          : '0 0 42px rgba(245, 158, 27, 0.46)';

  return (
    <EditorialGridCanvas variant="cream" arcStyle={idx % 2 === 0 ? 'single' : 'cross'}>
      {layout.sparkle !== false && (
        <Sparkle4Point
          size={140}
          rotationDeg={(idx * 27 + (stage === 2 ? 12 : 0)) % 90}
          style={{ position: 'absolute', top: 52, right: 74 }}
        />
      )}
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '80px 140px',
          gap: 22,
        }}
      >
        <BrandRow brands={layout.brands} size={68} />

        <div
          style={{
            fontFamily: FONTS.serifItalicBn,
            fontStyle: 'italic',
            fontSize: 54,
            lineHeight: 1.32,
            color: COLORS.inkSoft,
            textAlign: 'center',
          }}
        >
          {layout.eyebrow}
        </div>

        <div style={{ display: 'flex', alignItems: 'baseline', gap: 22, justifyContent: 'center', flexWrap: 'wrap' }}>
          <span
            style={{
              fontFamily: FONTS.latinSans,
              fontSize: layout.stat.length > 7 ? 128 : 168,
              fontWeight: 900,
              letterSpacing: '-0.04em',
              color: tone,
              textShadow: glow,
              lineHeight: 1.05,
            }}
          >
            {layout.stat}
          </span>
          {layout.statUnit && (
            <span
              style={{
                fontFamily: FONTS.sansBn,
                fontSize: 56,
                fontWeight: 900,
                color: COLORS.ink,
                lineHeight: 1.25,
              }}
            >
              {layout.statUnit}
            </span>
          )}
        </div>

        <div
          style={{
            fontFamily: FONTS.sansBn,
            fontSize: 66,
            fontWeight: 900,
            lineHeight: 1.25,
            color: COLORS.ink,
            textAlign: 'center',
            maxWidth: 1480,
            opacity: stage === 2 ? 1 : 0.01,
          }}
        >
          {layout.headline}
        </div>

        {layout.dashedBox && (
          <StaticDashedBox padding="16px 48px" style={{ marginTop: 8, opacity: stage === 2 ? 1 : 0 }}>
            <span
              style={{
                fontFamily: FONTS.serifItalicBn,
                fontStyle: 'italic',
                fontSize: 44,
                lineHeight: 1.3,
                color: COLORS.cobalt,
              }}
            >
              {layout.dashedBox}
            </span>
          </StaticDashedBox>
        )}

        {layout.subNote && (
          <div
            style={{
              marginTop: 6,
              fontFamily: FONTS.sansBn,
              fontSize: 32,
              fontWeight: 600,
              color: COLORS.inkMuted,
              textAlign: 'center',
              maxWidth: 1300,
              opacity: stage === 2 ? 1 : 0,
            }}
          >
            {layout.subNote}
          </div>
        )}
      </AbsoluteFill>
    </EditorialGridCanvas>
  );
};

/* ---------- 3. MULTI-GRADIENT BAR CHART ---------- */
const BarChartView: React.FC<{ layout: Extract<BeatLayout, { kind: 'bar_chart' }>; stage: 1 | 2 }> = ({ layout, stage }) => {
  const maxBarH = 380;
  const barW = layout.bars.length <= 2 ? 170 : layout.bars.length === 3 ? 132 : 104;
  const visibleBars = stage === 1 ? Math.max(1, Math.ceil(layout.bars.length / 2)) : layout.bars.length;

  return (
    <EditorialGridCanvas variant="cream" arcStyle="single">
      <AbsoluteFill
        style={{
          padding: '85px 115px',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 64,
        }}
      >
        {/* Left Context */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 22 }}>
          <div
            style={{
              fontFamily: FONTS.serifItalicBn,
              fontStyle: 'italic',
              fontSize: 48,
              lineHeight: 1.32,
              color: COLORS.inkSoft,
            }}
          >
            {layout.eyebrow}
          </div>
          <div
            style={{
              fontFamily: FONTS.sansBn,
              fontSize: 74,
              fontWeight: 900,
              lineHeight: 1.24,
              color: COLORS.ink,
            }}
          >
            {layout.headline}
          </div>
          {layout.subText && (
            <div
              style={{
                fontFamily: FONTS.sansBn,
                fontSize: 34,
                fontWeight: 600,
                lineHeight: 1.38,
                color: COLORS.inkSoft,
                opacity: stage === 2 ? 1 : 0.25,
              }}
            >
              {layout.subText}
            </div>
          )}
          {layout.badge && (
            <StaticDashedBox
              padding="14px 36px"
              bg={PILL_STYLES[layout.badge.tone].bg}
              borderColor={PILL_STYLES[layout.badge.tone].bd}
              style={{ marginTop: 8, opacity: stage === 2 ? 1 : 0 }}
            >
              <span
                style={{
                  fontFamily: FONTS.sansBn,
                  fontSize: 38,
                  fontWeight: 900,
                  lineHeight: 1.25,
                  color: PILL_STYLES[layout.badge.tone].fg,
                }}
              >
                {layout.badge.text}
              </span>
            </StaticDashedBox>
          )}
        </div>

        {/* Right Chart Card */}
        <div
          style={{
            width: 840,
            height: 690,
            backgroundColor: 'rgba(255,255,255,0.62)',
            borderRadius: 24,
            border: '2px solid rgba(18,18,18,0.10)',
            boxShadow: '0 24px 55px rgba(18,18,16,0.09)',
            padding: '40px 48px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            position: 'relative',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              {layout.brand && <BrandLogo brand={layout.brand} size={34} />}
              <span style={{ fontFamily: FONTS.sansBn, fontSize: 28, fontWeight: 800, color: COLORS.ink }}>
                {layout.chartTitle}
              </span>
            </div>
            <span style={{ fontFamily: FONTS.latinSans, fontSize: 20, fontWeight: 700, color: COLORS.inkMuted }}>
              {layout.chartUnit}
            </span>
          </div>

          <div
            style={{
              position: 'relative',
              flex: 1,
              marginTop: 26,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-around',
              paddingBottom: 78,
              paddingTop: 54,
            }}
          >
            {layout.targetLine && (
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  bottom: 78 + (layout.targetLine.pct / 100) * maxBarH,
                  borderTop: '2.5px dashed rgba(27,22,168,0.48)',
                  display: 'flex',
                  justifyContent: 'flex-end',
                }}
              >
                <span
                  style={{
                    marginTop: -34,
                    fontFamily: FONTS.latinSans,
                    fontSize: 18,
                    fontWeight: 800,
                    color: COLORS.cobalt,
                    backgroundColor: COLORS.bgCream,
                    padding: '2px 10px',
                    borderRadius: 6,
                  }}
                >
                  {layout.targetLine.label}
                </span>
              </div>
            )}

            <div style={{ position: 'absolute', left: 0, right: 0, bottom: 78, height: 3, backgroundColor: COLORS.ink }} />

            {layout.bars.map((b, i) => {
              const show = i < visibleBars;
              const bh = Math.max(24, (b.heightPct / 100) * maxBarH);
              return (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    zIndex: 2,
                    width: barW + 24,
                    opacity: show ? 1 : 0.08,
                  }}
                >
                  <div
                    style={{
                      marginBottom: 10,
                      fontFamily: FONTS.latinSans,
                      fontSize: layout.bars.length <= 3 ? 30 : 25,
                      fontWeight: 900,
                      color: b.palette === 'crimson' || b.palette === 'amber' ? COLORS.crimsonBright : COLORS.cobalt,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {b.valueLabel}
                  </div>
                  <div
                    style={{
                      width: barW,
                      height: show ? bh : 24,
                      borderRadius: '14px 14px 0 0',
                      background: BAR_GRADIENT[b.palette],
                      boxShadow: '0 12px 26px rgba(18,18,16,0.14)',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 14,
                      fontFamily: FONTS.sansBn,
                      fontSize: layout.bars.length <= 3 ? 25 : 21,
                      fontWeight: 800,
                      color: COLORS.ink,
                      textAlign: 'center',
                      maxWidth: barW + 46,
                      lineHeight: 1.2,
                    }}
                  >
                    {b.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>
    </EditorialGridCanvas>
  );
};

/* ---------- 4. STOCK / PRICE LINE CHART ---------- */
const LineChartView: React.FC<{ layout: Extract<BeatLayout, { kind: 'line_chart' }>; stage: 1 | 2 }> = ({ layout, stage }) => {
  const strokeColor = TONE_HEX[layout.lineColor];
  const W = 1320;
  const H = 430;
  const padX = 95;
  const padY = 78;
  const allPts = layout.points.map((p, i) => {
    const x =
      layout.points.length === 1
        ? W / 2
        : padX + (i / (layout.points.length - 1)) * (W - padX * 2);
    const y = H - padY - (p.value / 100) * (H - padY * 2);
    return { ...p, x, y };
  });
  const count = stage === 1 ? Math.max(2, Math.ceil(allPts.length * 0.6)) : allPts.length;
  const pts = allPts.slice(0, count);

  const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const areaPath =
    linePath + ` L ${pts[pts.length - 1].x.toFixed(1)} ${H - padY} L ${pts[0].x.toFixed(1)} ${H - padY} Z`;

  return (
    <EditorialGridCanvas variant="cream" arcStyle="single">
      <AbsoluteFill
        style={{
          padding: '74px 115px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 24,
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 36 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ fontFamily: FONTS.serifItalicBn, fontStyle: 'italic', fontSize: 42, color: COLORS.inkSoft }}>
              {layout.eyebrow}
            </div>
            <div style={{ fontFamily: FONTS.sansBn, fontSize: 64, fontWeight: 900, lineHeight: 1.24, color: COLORS.ink }}>
              {layout.headline}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
            {layout.brand && <BrandLogo brand={layout.brand} size={66} />}
            {layout.summaryPill && stage === 2 && (
              <div
                style={{
                  padding: '14px 30px',
                  borderRadius: 14,
                  backgroundColor: PILL_STYLES[layout.summaryPill.tone].bg,
                  border: `2.5px solid ${PILL_STYLES[layout.summaryPill.tone].bd}`,
                  color: PILL_STYLES[layout.summaryPill.tone].fg,
                  fontFamily: FONTS.sansBn,
                  fontSize: 34,
                  fontWeight: 900,
                }}
              >
                {layout.summaryPill.text}
              </div>
            )}
          </div>
        </div>

        {/* Chart Surface */}
        <div
          style={{
            flex: 1,
            backgroundColor: 'rgba(255,255,255,0.68)',
            borderRadius: 24,
            border: '2px solid rgba(18,18,18,0.10)',
            boxShadow: '0 22px 52px rgba(18,18,16,0.09)',
            padding: '32px 46px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: FONTS.sansBn, fontSize: 28, fontWeight: 800, color: COLORS.ink }}>
              {layout.chartTitle}
            </span>
            {layout.subText && (
              <span style={{ fontFamily: FONTS.sansBn, fontSize: 24, fontWeight: 600, color: COLORS.inkMuted }}>
                {layout.subText}
              </span>
            )}
          </div>

          <svg width="100%" height={H + 50} viewBox={`0 0 ${W} ${H + 50}`} style={{ overflow: 'visible' }}>
            <defs>
              <linearGradient id="lineAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={strokeColor} stopOpacity="0.26" />
                <stop offset="100%" stopColor={strokeColor} stopOpacity="0.01" />
              </linearGradient>
            </defs>

            {[0, 0.33, 0.66, 1].map((g, gi) => {
              const gy = padY + g * (H - padY * 2);
              return (
                <line
                  key={gi}
                  x1={padX - 30}
                  x2={W - padX + 30}
                  y1={gy}
                  y2={gy}
                  stroke="rgba(18,18,18,0.12)"
                  strokeWidth="2"
                  strokeDasharray="7 7"
                />
              );
            })}

            <path d={areaPath} fill="url(#lineAreaGrad)" />
            <path d={linePath} fill="none" stroke={strokeColor} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />

            {pts.map((p, i) => {
              const dotCol = p.highlight ? TONE_HEX[p.highlight] : strokeColor;
              return (
                <g key={i}>
                  <circle cx={p.x} cy={p.y} r="13" fill="#FFFFFF" stroke={dotCol} strokeWidth="5" />
                  <text
                    x={p.x}
                    y={p.y - 26}
                    textAnchor="middle"
                    fill={dotCol}
                    fontFamily={FONTS.latinSans}
                    fontSize="28"
                    fontWeight="900"
                  >
                    {p.tag}
                  </text>
                  <text
                    x={p.x}
                    y={H - padY + 46}
                    textAnchor="middle"
                    fill={COLORS.inkSoft}
                    fontFamily={FONTS.sansBn}
                    fontSize="24"
                    fontWeight="800"
                  >
                    {p.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </AbsoluteFill>
    </EditorialGridCanvas>
  );
};

/* ---------- 5. SPLIT SCREEN CONTRAST ---------- */
const SplitView: React.FC<{ layout: Extract<BeatLayout, { kind: 'split' }>; stage: 1 | 2 }> = ({ layout, stage }) => {
  const renderHalf = (side: typeof layout.left, visible: boolean) => {
    const col = TONE_HEX[side.accent];
    const tint =
      side.accent === 'amber'
        ? 'rgba(245,158,27,0.06)'
        : side.accent === 'crimson'
          ? 'rgba(220,53,34,0.055)'
          : side.accent === 'emerald'
            ? 'rgba(21,128,61,0.055)'
            : 'rgba(27,22,168,0.055)';
    const brands = side.brands ?? (side.brand ? [side.brand] : []);

    return (
      <div
        style={{
          width: '50%',
          height: '100%',
          backgroundColor: visible ? tint : 'transparent',
          borderTop: visible ? `12px solid ${col}` : '12px solid transparent',
          padding: '85px 70px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 24,
          opacity: visible ? 1 : 0,
        }}
      >
        {brands.length > 0 && (
          <div
            style={{
              width: 170,
              height: 170,
              borderRadius: '50%',
              backgroundColor: COLORS.white,
              boxShadow: '0 20px 44px rgba(18,18,16,0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
            }}
          >
            {brands.map((b, i) => (
              <div key={i} style={{ maxWidth: 130, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <BrandLogo brand={b} size={brands.length > 1 ? 56 : 74} />
              </div>
            ))}
          </div>
        )}
        <div style={{ fontFamily: FONTS.serifItalicBn, fontStyle: 'italic', fontSize: 44, color: COLORS.inkSoft }}>
          {side.eyebrow}
        </div>
        {side.stat && (
          <div
            style={{
              fontFamily: FONTS.latinSans,
              fontSize: 96,
              fontWeight: 900,
              letterSpacing: '-0.03em',
              color: col,
              lineHeight: 1.05,
            }}
          >
            {side.stat}
          </div>
        )}
        <div
          style={{
            fontFamily: FONTS.sansBn,
            fontSize: 60,
            fontWeight: 900,
            lineHeight: 1.25,
            color: side.accent === 'cobalt' ? COLORS.cobalt : COLORS.ink,
            textAlign: 'center',
            maxWidth: 780,
          }}
        >
          {side.headline}
        </div>
        <div
          style={{
            padding: '12px 34px',
            borderRadius: 999,
            backgroundColor: col,
            color: COLORS.white,
            fontFamily: FONTS.sansBn,
            fontSize: 30,
            fontWeight: 800,
            boxShadow: `0 12px 26px ${col}44`,
          }}
        >
          {side.pill}
        </div>
      </div>
    );
  };

  return (
    <EditorialGridCanvas variant="cream" arcStyle="none">
      <div style={{ display: 'flex', width: '100%', height: '100%', position: 'relative' }}>
        {renderHalf(layout.left, true)}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 0,
            height: stage === 2 ? '100%' : '35%',
            borderLeft: '3px dashed rgba(18,18,18,0.34)',
            zIndex: 10,
          }}
        />
        {renderHalf(layout.right, stage === 2)}
      </div>
    </EditorialGridCanvas>
  );
};

/* ---------- 6. DASHED SELECTION BOX CHECKLIST ---------- */
const ChecklistView: React.FC<{ layout: Extract<BeatLayout, { kind: 'checklist' }>; idx: number; stage: 1 | 2 }> = ({
  layout,
  idx,
  stage,
}) => {
  const showCount = stage === 1 ? Math.max(1, Math.ceil(layout.items.length / 2)) : layout.items.length;
  return (
    <EditorialGridCanvas variant="cream" arcStyle="cross">
      {layout.sparkle !== false && (
        <>
          <Sparkle4Point size={150} rotationDeg={15 + idx * 11 + (stage === 2 ? 10 : 0)} style={{ position: 'absolute', top: 44, right: 64 }} />
          <Sparkle4Point
            size={170}
            blurPx={6}
            rotationDeg={-20}
            style={{ position: 'absolute', bottom: 32, left: 48, opacity: 0.65 }}
          />
        </>
      )}
      <AbsoluteFill
        style={{
          padding: '76px 140px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 26,
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: FONTS.serifItalicBn, fontStyle: 'italic', fontSize: 44, color: COLORS.inkMuted }}>
            {layout.eyebrow}
          </div>
          {layout.headline && (
            <div style={{ fontFamily: FONTS.sansBn, fontSize: 66, fontWeight: 900, lineHeight: 1.24, color: COLORS.ink }}>
              {layout.headline}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: layout.items.length >= 4 ? 20 : 26, width: 1320 }}>
          {layout.items.map((item: CheckItem, i: number) => {
            const bCol = TONE_HEX[item.badgeColor ?? (i === 0 ? 'cobalt' : i === 1 ? 'purple' : i === 2 ? 'steel' : 'emerald')];
            return (
              <StaticDashedBox
                key={i}
                padding={layout.items.length >= 4 ? '16px 38px' : '22px 44px'}
                style={{ width: '100%', justifyContent: 'space-between', opacity: i < showCount ? 1 : 0 }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 26, flex: 1 }}>
                  <span
                    style={{
                      fontFamily: FONTS.latinSans,
                      fontSize: 30,
                      fontWeight: 900,
                      color: COLORS.white,
                      backgroundColor: bCol,
                      padding: '6px 18px',
                      borderRadius: 8,
                      flexShrink: 0,
                    }}
                  >
                    {item.num}
                  </span>
                  {item.brand && <BrandLogo brand={item.brand} size={46} />}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <span
                      style={{
                        fontFamily: FONTS.sansBn,
                        fontSize: layout.items.length >= 4 ? 42 : 48,
                        fontWeight: 900,
                        lineHeight: 1.26,
                        color: COLORS.ink,
                      }}
                    >
                      {item.text}
                    </span>
                    {item.sub && (
                      <span style={{ fontFamily: FONTS.sansBn, fontSize: 27, fontWeight: 600, color: COLORS.inkSoft }}>
                        {item.sub}
                      </span>
                    )}
                  </div>
                </div>
                {item.pill && (
                  <span
                    style={{
                      marginLeft: 20,
                      padding: '8px 22px',
                      borderRadius: 12,
                      backgroundColor: PILL_STYLES[item.pill.tone].bg,
                      border: `2px solid ${PILL_STYLES[item.pill.tone].bd}`,
                      color: PILL_STYLES[item.pill.tone].fg,
                      fontFamily: FONTS.sansBn,
                      fontSize: 30,
                      fontWeight: 900,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {item.pill.text}
                  </span>
                )}
              </StaticDashedBox>
            );
          })}
        </div>
      </AbsoluteFill>
    </EditorialGridCanvas>
  );
};

/* ---------- 7. DOTTED SHOWCASE RING + EDITORIAL UI / NEWS CARD ---------- */
const DottedFocusView: React.FC<{ layout: Extract<BeatLayout, { kind: 'dotted_focus' }>; idx: number; stage: 1 | 2 }> = ({
  layout,
  idx,
  stage,
}) => (
  <EditorialGridCanvas variant="cream" arcStyle="single">
    <Sparkle4Point size={132} rotationDeg={(idx * 23 + (stage === 2 ? 16 : 0)) % 90} style={{ position: 'absolute', top: 44, right: 66 }} />
    <AbsoluteFill
      style={{
        padding: '80px 115px',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 88,
      }}
    >
      {/* Left Dotted Showcase Ring */}
      <StaticDottedRing size={376} rotDeg={(idx * 17 + (stage === 2 ? 18 : 0)) % 360}>
        <div
          style={{
            width: 282,
            height: 282,
            borderRadius: '50%',
            backgroundColor: COLORS.white,
            boxShadow: '0 22px 50px rgba(18,18,16,0.14)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
            padding: 20,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            {layout.brands.map((b, i) => (
              <BrandLogo key={i} brand={b} size={layout.brands.length > 1 ? 68 : 108} />
            ))}
          </div>
          <span
            style={{
              fontFamily: FONTS.sansBn,
              fontSize: 28,
              fontWeight: 900,
              color: COLORS.ink,
              textAlign: 'center',
            }}
          >
            {layout.ringLabel}
          </span>
        </div>
      </StaticDottedRing>

      {/* Right Context + UI/News Card */}
      <div style={{ flex: 1, maxWidth: 1020, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div style={{ fontFamily: FONTS.serifItalicBn, fontStyle: 'italic', fontSize: 44, color: COLORS.inkSoft }}>
          {layout.eyebrow}
        </div>
        <div style={{ fontFamily: FONTS.sansBn, fontSize: 66, fontWeight: 900, lineHeight: 1.24, color: COLORS.ink }}>
          {layout.headline}
        </div>

        {/* Clean Editorial UI / Press / Memo Card */}
        <div
          style={{
            backgroundColor: COLORS.white,
            borderRadius: 22,
            border: '2px solid rgba(18,18,18,0.12)',
            boxShadow: '0 22px 52px rgba(18,18,16,0.10)',
            overflow: 'hidden',
            opacity: stage === 2 ? 1 : 0.14,
          }}
        >
          <div
            style={{
              padding: '18px 30px',
              backgroundColor: '#FAF9F5',
              borderBottom: '1.5px solid #EAE7DF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span style={{ fontFamily: FONTS.latinSans, fontSize: 22, fontWeight: 800, color: COLORS.ink }}>
              {layout.cardHeader}
            </span>
            {layout.cardStatus && (
              <span
                style={{
                  padding: '6px 18px',
                  borderRadius: 999,
                  backgroundColor: TONE_HEX[layout.cardStatus.tone],
                  color: COLORS.white,
                  fontFamily: FONTS.latinSans,
                  fontSize: 17,
                  fontWeight: 900,
                  letterSpacing: '0.06em',
                }}
              >
                {layout.cardStatus.text}
              </span>
            )}
          </div>
          <div style={{ padding: '28px 32px', display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div
              style={{
                fontFamily: FONTS.sansBn,
                fontSize: 38,
                fontWeight: 700,
                lineHeight: 1.4,
                color: COLORS.ink,
              }}
            >
              {layout.cardBody}
            </div>
            {layout.progressPct !== undefined && (
              <div style={{ width: '100%', height: 22, borderRadius: 999, backgroundColor: '#ECEAE3', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${layout.progressPct}%`,
                    height: '100%',
                    borderRadius: 999,
                    backgroundColor: TONE_HEX[layout.progressTone ?? 'cobalt'],
                  }}
                />
              </div>
            )}
            {layout.cardFooter && (
              <div style={{ fontFamily: FONTS.sansBn, fontSize: 25, fontWeight: 600, color: COLORS.inkMuted }}>
                {layout.cardFooter}
              </div>
            )}
          </div>
        </div>

        {layout.dashedTag && (
          <StaticDashedBox padding="12px 36px" style={{ alignSelf: 'flex-start', opacity: stage === 2 ? 1 : 0 }}>
            <span style={{ fontFamily: FONTS.serifItalicBn, fontStyle: 'italic', fontSize: 36, color: COLORS.cobalt }}>
              {layout.dashedTag}
            </span>
          </StaticDashedBox>
        )}
      </div>
    </AbsoluteFill>
  </EditorialGridCanvas>
);

/* ---------- 8. TICKER / ROSTER MULTI-CARD GRID ---------- */
const TickerGridView: React.FC<{ layout: Extract<BeatLayout, { kind: 'ticker_grid' }>; stage: 1 | 2 }> = ({ layout, stage }) => {
  const cols = layout.cards.length <= 3 ? layout.cards.length : 2;
  const visibleCount = stage === 1 ? Math.max(2, Math.ceil(layout.cards.length / 2)) : layout.cards.length;
  return (
    <EditorialGridCanvas variant="cream" arcStyle="single">
      <AbsoluteFill
        style={{
          padding: '76px 120px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 32,
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: FONTS.serifItalicBn, fontStyle: 'italic', fontSize: 44, color: COLORS.inkSoft }}>
            {layout.eyebrow}
          </div>
          <div style={{ fontFamily: FONTS.sansBn, fontSize: 70, fontWeight: 900, lineHeight: 1.24, color: COLORS.ink }}>
            {layout.headline}
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${cols}, 1fr)`,
            gap: 32,
            width: '100%',
          }}
        >
          {layout.cards.map((c: TickerCard, i: number) => {
            const col = TONE_HEX[c.tone];
            const ps = PILL_STYLES[c.tone];
            return (
              <div
                key={i}
                style={{
                  backgroundColor: COLORS.white,
                  borderRadius: 22,
                  border: `2.5px solid ${col}33`,
                  borderLeft: `10px solid ${col}`,
                  boxShadow: '0 20px 44px rgba(18,18,16,0.09)',
                  padding: '32px 36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 24,
                  opacity: i < visibleCount ? 1 : 0.08,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
                  {c.brand && <BrandLogo brand={c.brand} size={62} />}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <span style={{ fontFamily: FONTS.sansBn, fontSize: 38, fontWeight: 900, color: COLORS.ink }}>
                      {c.title}
                    </span>
                    {c.sub && (
                      <span style={{ fontFamily: FONTS.sansBn, fontSize: 24, fontWeight: 600, color: COLORS.inkMuted }}>
                        {c.sub}
                      </span>
                    )}
                  </div>
                </div>
                <span
                  style={{
                    padding: '12px 24px',
                    borderRadius: 14,
                    backgroundColor: ps.bg,
                    color: ps.fg,
                    fontFamily: FONTS.latinSans,
                    fontSize: 40,
                    fontWeight: 900,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {c.value}
                </span>
              </div>
            );
          })}
        </div>

        {layout.subNote && (
          <div style={{ textAlign: 'center', fontFamily: FONTS.sansBn, fontSize: 32, fontWeight: 700, color: COLORS.inkSoft, opacity: stage === 2 ? 1 : 0 }}>
            {layout.subNote}
          </div>
        )}
      </AbsoluteFill>
    </EditorialGridCanvas>
  );
};

/* ---------- 9. FINALE TARGET BULLSEYE ---------- */
const FinaleTargetView: React.FC<{ layout: Extract<BeatLayout, { kind: 'finale_target' }>; stage: 1 | 2 }> = ({ layout, stage }) => (
  <EditorialGridCanvas variant="cream" arcStyle="cross">
    <Sparkle4Point size={160} rotationDeg={16} style={{ position: 'absolute', top: 44, left: 60 }} />
    <Sparkle4Point size={190} blurPx={7} rotationDeg={-18} style={{ position: 'absolute', bottom: 26, right: 44, opacity: 0.7 }} />
    <AbsoluteFill
      style={{
        padding: '76px 115px',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 64,
      }}
    >
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ fontFamily: FONTS.serifItalicBn, fontStyle: 'italic', fontSize: 44, color: COLORS.inkMuted }}>
          {layout.eyebrow}
        </div>
        <div style={{ fontFamily: FONTS.sansBn, fontSize: 64, fontWeight: 900, lineHeight: 1.24, color: COLORS.ink }}>
          {layout.headline}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          {layout.cards.map((item, i) => {
            const bCol = TONE_HEX[item.badgeColor ?? (i === 0 ? 'cobalt' : i === 1 ? 'purple' : 'steel')];
            const show = stage === 2 || i < 2;
            return (
              <StaticDashedBox key={i} padding="18px 36px" style={{ width: 940, justifyContent: 'flex-start', opacity: show ? 1 : 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                  <span
                    style={{
                      fontFamily: FONTS.latinSans,
                      fontSize: 30,
                      fontWeight: 900,
                      color: COLORS.white,
                      backgroundColor: bCol,
                      padding: '6px 16px',
                      borderRadius: 8,
                    }}
                  >
                    {item.num}
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <span style={{ fontFamily: FONTS.sansBn, fontSize: 40, fontWeight: 900, color: COLORS.ink }}>
                      {item.text}
                    </span>
                    {item.sub && (
                      <span style={{ fontFamily: FONTS.sansBn, fontSize: 25, fontWeight: 600, color: COLORS.inkSoft }}>
                        {item.sub}
                      </span>
                    )}
                  </div>
                </div>
              </StaticDashedBox>
            );
          })}
        </div>
        {layout.disclaimer && (
          <div style={{ marginTop: 8, fontFamily: FONTS.sansBn, fontSize: 24, fontWeight: 600, color: COLORS.inkMuted, opacity: stage === 2 ? 1 : 0 }}>
            {layout.disclaimer}
          </div>
        )}
      </div>

      {/* Static crisp 3D Target + Bullseye Arrow */}
      <div style={{ width: 490, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
        <div style={{ position: 'relative', width: 440, height: 440 }}>
          <svg
            width="440"
            height="440"
            viewBox="0 0 440 440"
            style={{ filter: 'drop-shadow(-14px 22px 28px rgba(18, 18, 16, 0.24))' }}
          >
            <ellipse cx="204" cy="220" rx="142" ry="184" fill="#3B3A38" />
            <ellipse cx="212" cy="220" rx="142" ry="184" fill="#E6E4DF" />
            <ellipse cx="216" cy="220" rx="134" ry="174" fill="#F8F7F4" />
            <ellipse cx="218" cy="220" rx="112" ry="145" fill="#B81F25" />
            <ellipse cx="220" cy="220" rx="84" ry="109" fill="#F8F7F4" />
            <ellipse cx="222" cy="220" rx="56" ry="72" fill="#B81F25" />
            <ellipse cx="224" cy="220" rx="28" ry="36" fill="#F8F7F4" />
            <ellipse cx="225" cy="220" rx="12" ry="16" fill="#B81F25" />
          </svg>
          {stage === 2 && (
            <svg
              width="280"
              height="80"
              viewBox="0 0 280 80"
              style={{ position: 'absolute', left: 222, top: 184, filter: 'drop-shadow(0 8px 12px rgba(0,0,0,0.22))' }}
            >
              <polygon points="0,40 24,33 24,47" fill="#333333" />
              <rect x="20" y="36.5" width="210" height="7" rx="3.5" fill="#5A4634" />
              <polygon points="218,36 266,18 256,36" fill={COLORS.steelBlue} />
              <polygon points="218,44 266,62 256,44" fill={COLORS.crimson} />
            </svg>
          )}
        </div>
        <div
          style={{
            fontFamily: FONTS.sansBn,
            fontSize: 28,
            fontWeight: 900,
            color: COLORS.steelBlue,
            letterSpacing: '0.06em',
            opacity: stage === 2 ? 1 : 0.35,
          }}
        >
          {layout.targetLabel}
        </div>
      </div>
    </AbsoluteFill>
  </EditorialGridCanvas>
);

export const BeatCardFrame: React.FC<{ beat: VideoBeat; index: number; totalDuration: number; stage: 1 | 2 }> = ({
  beat,
  index,
  totalDuration,
  stage,
}) => {
  const pct = Math.min(100, Math.max(0, ((beat.startSec + beat.endSec) / 2 / totalDuration) * 100));

  let content: React.ReactNode = null;
  switch (beat.layout.kind) {
    case 'chapter':
      content = <ChapterView layout={beat.layout} />;
      break;
    case 'hero_stat':
      content = <HeroStatView layout={beat.layout} idx={index} stage={stage} />;
      break;
    case 'bar_chart':
      content = <BarChartView layout={beat.layout} stage={stage} />;
      break;
    case 'line_chart':
      content = <LineChartView layout={beat.layout} stage={stage} />;
      break;
    case 'split':
      content = <SplitView layout={beat.layout} stage={stage} />;
      break;
    case 'checklist':
      content = <ChecklistView layout={beat.layout} idx={index} stage={stage} />;
      break;
    case 'dotted_focus':
      content = <DottedFocusView layout={beat.layout} idx={index} stage={stage} />;
      break;
    case 'ticker_grid':
      content = <TickerGridView layout={beat.layout} stage={stage} />;
      break;
    case 'finale_target':
      content = <FinaleTargetView layout={beat.layout} stage={stage} />;
      break;
  }

  return (
    <AbsoluteFill>
      {content}

      {/* Minimalist subtle Chapter Tag Pill (top-left, hidden on full-screen Chapter blocks) */}
      {beat.layout.kind !== 'chapter' && (
        <div
          style={{
            position: 'absolute',
            top: 28,
            left: 42,
            padding: '6px 18px',
            borderRadius: 999,
            backgroundColor: 'rgba(255, 255, 255, 0.72)',
            border: '1.5px solid rgba(18, 18, 18, 0.12)',
            fontFamily: FONTS.sansBn,
            fontSize: 20,
            fontWeight: 700,
            color: COLORS.inkSoft,
          }}
        >
          {beat.chapterTag}
        </div>
      )}

      {/* Subtle hairline video timeline progress along very bottom */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 5,
          backgroundColor: 'rgba(18,18,18,0.08)',
        }}
      >
        <div
          style={{
            width: `${pct.toFixed(2)}%`,
            height: '100%',
            backgroundColor: beat.layout.kind === 'chapter' ? COLORS.limeMid : COLORS.cobalt,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
