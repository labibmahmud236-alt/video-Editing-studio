import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  AnthropicLogoSvg,
  BlurRevealText,
  ClaudeLogoSvg,
  DashedSelectionBox,
  DottedShowcaseRing,
  EditorialGridCanvas,
  GlossySphere3D,
  OpenAILogoSvg,
  Sparkle4Point,
  TargetBullseye3D,
} from './Primitives';
import { COLORS, FONTS, sec } from './tokens';

/* ============================================================================
 * SCENE 1 (0.00s - 5.45s | 327 frames)
 * "চ্যাট জিপিটি বানানো কোম্পানির টাকা ফুরিয়ে যাচ্ছে—এমন খবর কি আপনি বিশ্বাস করবেন?"
 * ============================================================================ */
export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Beat 1A: Cobalt block + lime 3D sphere (0.00s - 1.85s), then zoom-up wipe (1.85s - 2.30s)
  const cardPop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.8 },
  });
  const sphereBounce = spring({
    frame: frame - 8,
    fps,
    config: { damping: 10, stiffness: 210, mass: 0.7 },
  });

  const wipeStart = sec(1.82);
  const wipeEnd = sec(2.28);
  const wipeProg = interpolate(frame, [wipeStart, wipeEnd], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.7, 0, 0.25, 1),
  });

  const cardScale = interpolate(cardPop, [0, 1], [0.76, 1]) * interpolate(wipeProg, [0, 1], [1, 2.35]);
  const cardY = interpolate(wipeProg, [0, 1], [0, -1180]);
  const cardOpacity = interpolate(frame, [wipeEnd - 6, wipeEnd], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Beat 1B: "টাকা ফুরিয়ে যাচ্ছে" (2.00s - 5.45s)
  const beat1BStart = sec(1.98);
  const beat1BVis = frame >= beat1BStart;
  const shiftUp = interpolate(frame, [sec(3.40), sec(3.85)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Draining cash runway bar (100% -> 14%)
  const drainPct = interpolate(frame, [sec(2.15), sec(3.30)], [96, 14], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.35, 0.05, 0.2, 1),
  });
  const barRedMix = interpolate(drainPct, [18, 55], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const barColor = barRedMix > 0.5 ? COLORS.crimsonBright : COLORS.amber;

  // Exit fade into Scene 2
  const exitOpacity = interpolate(frame, [sec(5.25), sec(5.45)], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ opacity: exitOpacity }}>
      {/* Layer 1: Warm cream editorial canvas revealed underneath the cobalt wipe */}
      <EditorialGridCanvas variant="cream" arcStyle="single">
        {beat1BVis && (
          <AbsoluteFill
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              padding: '0 140px',
            }}
          >
            {/* Upper Headline + Cash Runway Bar (softens & lifts when Beat 1C arrives) */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                translate: `0px ${interpolate(shiftUp, [0, 1], [0, -145])}px`,
                scale: `${interpolate(shiftUp, [0, 1], [1, 0.80])}`,
                opacity: interpolate(shiftUp, [0, 1], [1, 0.42]),
              }}
            >
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 28, flexWrap: 'nowrap' }}>
                <BlurRevealText enterFrame={sec(2.02)} durationFrames={16} direction="left">
                  <span
                    style={{
                      fontFamily: FONTS.sansBn,
                      fontSize: 122,
                      fontWeight: 900,
                      lineHeight: 1.25,
                      color: COLORS.cobalt,
                    }}
                  >
                    টাকা
                  </span>
                </BlurRevealText>
                <BlurRevealText enterFrame={sec(2.26)} durationFrames={18} direction="up">
                  <span
                    style={{
                      fontFamily: FONTS.sansBn,
                      fontSize: 122,
                      fontWeight: 900,
                      lineHeight: 1.25,
                      color: COLORS.crimsonBright,
                    }}
                  >
                    ফুরিয়ে যাচ্ছে
                  </span>
                </BlurRevealText>
              </div>

              {/* Sleek Runway Drain Gauge */}
              <div
                style={{
                  marginTop: 28,
                  width: 760,
                  opacity: interpolate(frame, [sec(2.15), sec(2.35)], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  }),
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 10,
                    fontFamily: FONTS.latinSans,
                    fontSize: 20,
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    color: COLORS.inkSoft,
                  }}
                >
                  <span>CASH RESERVE</span>
                  <span style={{ color: barColor }}>{Math.round(drainPct)}%</span>
                </div>
                <div
                  style={{
                    width: '100%',
                    height: 22,
                    borderRadius: 999,
                    backgroundColor: 'rgba(18, 18, 18, 0.10)',
                    border: '2px solid rgba(18, 18, 18, 0.18)',
                    overflow: 'hidden',
                    padding: 3,
                  }}
                >
                  <div
                    style={{
                      width: `${drainPct}%`,
                      height: '100%',
                      borderRadius: 999,
                      background:
                        barRedMix > 0.5
                          ? `linear-gradient(90deg, ${COLORS.amber}, ${COLORS.crimsonBright})`
                          : `linear-gradient(90deg, ${COLORS.teal}, ${COLORS.amber})`,
                      boxShadow: `0 0 18px ${barColor}66`,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Beat 1C: "এমন খবর কি আপনি বিশ্বাস করবেন?" */}
            {frame >= sec(3.40) && (
              <div
                style={{
                  position: 'absolute',
                  top: 535,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 28,
                }}
              >
                <BlurRevealText enterFrame={sec(3.42)} durationFrames={16} direction="up">
                  <div
                    style={{
                      fontFamily: FONTS.serifItalicBn,
                      fontStyle: 'italic',
                      fontSize: 64,
                      lineHeight: 1.32,
                      color: COLORS.ink,
                    }}
                  >
                    এমন খবর কি আপনি
                  </div>
                </BlurRevealText>

                {frame >= sec(4.28) && (
                  <DashedSelectionBox enterFrame={sec(4.30)} padding="18px 56px">
                    <span
                      style={{
                        fontFamily: FONTS.sansBn,
                        fontSize: 82,
                        fontWeight: 900,
                        lineHeight: 1.25,
                        color: COLORS.cobalt,
                      }}
                    >
                      বিশ্বাস করবেন?
                    </span>
                  </DashedSelectionBox>
                )}
              </div>
            )}
          </AbsoluteFill>
        )}
      </EditorialGridCanvas>

      {/* Layer 2: Opening Bright Canvas + Signature Cobalt Block + Lime 3D Sphere Wipe */}
      {cardOpacity > 0.005 && (
        <AbsoluteFill
          style={{
            opacity: interpolate(wipeProg, [0.15, 0.72], [1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <EditorialGridCanvas variant="bright" arcStyle="none">
            <div />
          </EditorialGridCanvas>
        </AbsoluteFill>
      )}

      {cardOpacity > 0.005 && (
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            opacity: cardOpacity,
          }}
        >
          <div
            style={{
              position: 'relative',
              backgroundColor: COLORS.cobalt,
              padding: '54px 86px',
              borderRadius: 8,
              boxShadow: '0 28px 65px rgba(27, 22, 168, 0.30)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 14,
              scale: `${cardScale}`,
              translate: `0px ${cardY}px`,
            }}
          >
            {/* Top Brand Row: Official OpenAI Blossom + ChatGPT */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
              <OpenAILogoSvg size={82} color={COLORS.white} />
              <span
                style={{
                  fontFamily: FONTS.latinSans,
                  fontSize: 96,
                  fontWeight: 900,
                  letterSpacing: '-0.03em',
                  color: COLORS.white,
                  lineHeight: 1.05,
                }}
              >
                ChatGPT
              </span>
            </div>

            {/* Bengali Subtitle inside Cobalt Card */}
            <div
              style={{
                fontFamily: FONTS.sansBn,
                fontSize: 64,
                fontWeight: 800,
                lineHeight: 1.28,
                color: 'rgba(255, 255, 255, 0.95)',
              }}
            >
              বানানো কোম্পানির
            </div>

            {/* Signature Bouncing 3D Lime-Green Sphere from Beat 1 Reference */}
            <GlossySphere3D
              size={118}
              style={{
                position: 'absolute',
                top: -48,
                right: -42,
                scale: `${interpolate(sphereBounce, [0, 1], [0.2, 1])}`,
                translate: `0px ${Math.sin((frame / fps) * 4.5) * 6}px`,
              }}
            />
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 2 (5.40s - 12.55s | 429 frames, local 0 = 5.40s)
 * "যে কোম্পানি পৃথিবীর সবচেয়ে জনপ্রিয় এআই বানিয়েছে, সেই ওপেনএআই টাকা তুলতে গিয়ে হিমশিম খাচ্ছে।"
 * ============================================================================ */
export const Scene2OpenAI: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = interpolate(frame, [sec(6.95), sec(7.15)], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Switch cleanly from Beat 2A (0.0s - 4.10s) to Beat 2B (4.10s - 7.15s)
  const swapProg = interpolate(frame, [sec(4.00), sec(4.32)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });

  const uiCardPop = spring({
    frame: frame - sec(1.70),
    fps,
    config: { damping: 15, stiffness: 190, mass: 0.8 },
  });

  const strugglePop = spring({
    frame: frame - sec(4.25),
    fps,
    config: { damping: 15, stiffness: 200, mass: 0.8 },
  });

  // Subtle vibration on "হিমশিম খাচ্ছে" struggle bar
  const struggleShake =
    frame >= sec(5.90) ? Math.sin((frame - sec(5.90)) * 0.85) * 4 : 0;

  return (
    <AbsoluteFill style={{ opacity: enterOpacity * exitOpacity }}>
      <EditorialGridCanvas variant="cream" arcStyle="single">
        {/* BEAT 2A: পৃথিবীর সবচেয়ে জনপ্রিয় AI + Dotted Circle OpenAI + ChatGPT UI */}
        {swapProg < 0.99 && (
          <AbsoluteFill
            style={{
              padding: '85px 120px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              opacity: 1 - swapProg,
              translate: `0px ${interpolate(swapProg, [0, 1], [0, -70])}px`,
            }}
          >
            {/* Top Editorial Typography Pairing */}
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                justifyContent: 'center',
                gap: 28,
              }}
            >
              <BlurRevealText enterFrame={sec(0.25)} durationFrames={16} direction="up">
                <span
                  style={{
                    fontFamily: FONTS.serifItalicBn,
                    fontStyle: 'italic',
                    fontSize: 64,
                    lineHeight: 1.32,
                    color: COLORS.ink,
                  }}
                >
                  পৃথিবীর সবচেয়ে
                </span>
              </BlurRevealText>
              <BlurRevealText enterFrame={sec(1.55)} durationFrames={18} direction="left">
                <span
                  style={{
                    fontFamily: FONTS.sansBn,
                    fontSize: 94,
                    fontWeight: 900,
                    lineHeight: 1.25,
                    color: COLORS.cobalt,
                  }}
                >
                  জনপ্রিয় AI
                </span>
              </BlurRevealText>
            </div>

            {/* Center 16:9 Split: Dotted Showcase Ring (Left) + Clean ChatGPT UI Card (Right) */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 110,
                flex: 1,
              }}
            >
              {/* Exact Reference Dotted Circle Showcase */}
              <DottedShowcaseRing size={370} enterFrame={sec(0.50)}>
                <div
                  style={{
                    width: 268,
                    height: 268,
                    borderRadius: '50%',
                    backgroundColor: COLORS.white,
                    boxShadow: '0 22px 48px rgba(18, 18, 16, 0.14)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 14,
                  }}
                >
                  <OpenAILogoSvg size={118} color={COLORS.ink} />
                  <span
                    style={{
                      fontFamily: FONTS.latinSans,
                      fontSize: 30,
                      fontWeight: 800,
                      letterSpacing: '-0.02em',
                      color: COLORS.ink,
                    }}
                  >
                    OpenAI
                  </span>
                </div>
              </DottedShowcaseRing>

              {/* Clean Real-Style ChatGPT Interface Mockup ("Show, Don't Just Tell") */}
              <div
                style={{
                  width: 660,
                  backgroundColor: COLORS.white,
                  borderRadius: 22,
                  border: '2px solid rgba(18,18,18,0.10)',
                  boxShadow: '0 26px 60px rgba(18, 18, 16, 0.13)',
                  overflow: 'hidden',
                  scale: `${interpolate(uiCardPop, [0, 1], [0.85, 1])}`,
                  opacity: interpolate(frame - sec(1.70), [0, 12], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  }),
                }}
              >
                {/* Browser/App Header */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '18px 26px',
                    borderBottom: '1.5px solid #EFECE6',
                    backgroundColor: '#FAF9F6',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <OpenAILogoSvg size={28} color={COLORS.ink} />
                    <span
                      style={{
                        fontFamily: FONTS.latinSans,
                        fontSize: 22,
                        fontWeight: 700,
                        color: COLORS.ink,
                      }}
                    >
                      ChatGPT
                    </span>
                  </div>
                  <div
                    style={{
                      padding: '6px 16px',
                      borderRadius: 999,
                      backgroundColor: '#E6F6F0',
                      color: COLORS.openaiGreen,
                      fontFamily: FONTS.latinSans,
                      fontSize: 16,
                      fontWeight: 800,
                    }}
                  >
                    #1 AI PLATFORM
                  </div>
                </div>

                {/* Chat Prompt Body */}
                <div
                  style={{
                    padding: '34px 32px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 24,
                  }}
                >
                  <div
                    style={{
                      textAlign: 'center',
                      fontFamily: FONTS.latinSans,
                      fontSize: 30,
                      fontWeight: 700,
                      color: COLORS.ink,
                    }}
                  >
                    What can I help with?
                  </div>
                  {/* Authentic Rounded Prompt Input Box */}
                  <div
                    style={{
                      border: '2px solid #E2E0D8',
                      borderRadius: 18,
                      padding: '18px 22px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      backgroundColor: '#FDFDFC',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.latinSans,
                        fontSize: 22,
                        color: COLORS.inkMuted,
                      }}
                    >
                      Ask anything...
                    </span>
                    <div
                      style={{
                        width: 42,
                        height: 42,
                        borderRadius: '50%',
                        backgroundColor: COLORS.ink,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: COLORS.white,
                        fontFamily: FONTS.latinSans,
                        fontSize: 22,
                        fontWeight: 800,
                      }}
                    >
                      ↑
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AbsoluteFill>
        )}

        {/* BEAT 2B: "সেই ওপেনএআই টাকা তুলতে গিয়ে হিমশিম খাচ্ছে।" */}
        {swapProg > 0.01 && (
          <AbsoluteFill
            style={{
              padding: '90px 130px',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 100,
              opacity: swapProg,
            }}
          >
            {/* Signature Purple 4-Point Sparkle Accent (top-right) */}
            <Sparkle4Point
              size={140}
              rotationDeg={(frame / fps) * 14}
              style={{ position: 'absolute', top: 55, right: 85 }}
            />

            {/* Left Column: OpenAI Brand Card */}
            <div
              style={{
                width: 470,
                backgroundColor: COLORS.white,
                borderRadius: 24,
                border: '2px solid rgba(18,18,18,0.10)',
                boxShadow: '0 24px 55px rgba(18, 18, 16, 0.12)',
                padding: '54px 44px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 24,
                scale: `${interpolate(strugglePop, [0, 1], [0.86, 1])}`,
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.serifItalicBn,
                  fontStyle: 'italic',
                  fontSize: 40,
                  color: COLORS.inkMuted,
                }}
              >
                সেই কোম্পানি
              </div>
              <OpenAILogoSvg size={136} color={COLORS.ink} />
              <div
                style={{
                  fontFamily: FONTS.latinSans,
                  fontSize: 54,
                  fontWeight: 900,
                  letterSpacing: '-0.03em',
                  color: COLORS.ink,
                }}
              >
                OpenAI
              </div>
            </div>

            {/* Right Column: Kinetic Struggle Headline */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: 20,
                maxWidth: 920,
              }}
            >
              <BlurRevealText enterFrame={sec(4.85)} durationFrames={16} direction="up">
                <div
                  style={{
                    fontFamily: FONTS.serifItalicBn,
                    fontStyle: 'italic',
                    fontSize: 64,
                    lineHeight: 1.32,
                    color: COLORS.inkSoft,
                  }}
                >
                  টাকা তুলতে গিয়ে
                </div>
              </BlurRevealText>

              <BlurRevealText enterFrame={sec(5.85)} durationFrames={16} direction="left">
                <div
                  style={{
                    fontFamily: FONTS.sansBn,
                    fontSize: 112,
                    fontWeight: 900,
                    lineHeight: 1.24,
                    color: COLORS.ink,
                    translate: `${struggleShake}px 0px`,
                  }}
                >
                  হিমশিম খাচ্ছে
                </div>
              </BlurRevealText>

              {/* Bold Crimson-Amber Accent Underline + Funding Alert Meter */}
              <div
                style={{
                  marginTop: 12,
                  width: 640,
                  height: 14,
                  borderRadius: 999,
                  backgroundColor: 'rgba(18,18,18,0.10)',
                  overflow: 'hidden',
                  opacity: interpolate(frame, [sec(5.90), sec(6.15)], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  }),
                }}
              >
                <div
                  style={{
                    width: `${interpolate(frame, [sec(5.90), sec(6.80)], [62, 34], {
                      extrapolateLeft: 'clamp',
                      extrapolateRight: 'clamp',
                    })}%`,
                    height: '100%',
                    borderRadius: 999,
                    background: `linear-gradient(90deg, ${COLORS.amber}, ${COLORS.crimsonBright})`,
                  }}
                />
              </div>
            </div>
          </AbsoluteFill>
        )}
      </EditorialGridCanvas>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 3 (12.50s - 18.05s | 333 frames, local 0 = 12.50s)
 * "সেপ্টেম্বরে তারা চেয়েছিল ৩০ বিলিয়ন ডলার, এখন ২০ বিলিয়নও তুলতে পারছে না।"
 * ============================================================================ */
export const Scene3FundingDrop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = interpolate(frame, [sec(5.35), sec(5.55)], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Glowing Amber Counter: rolls 0 -> 30 at 1.50s - 2.50s (abs 14.00s - 15.00s)
  const roll30 = interpolate(frame, [sec(1.50), sec(2.55)], [0, 30], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Shift to $20B shortfall at 3.15s (abs 15.65s)
  const dropPhase = interpolate(frame, [sec(3.15), sec(3.65)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const roll20 = interpolate(frame, [sec(3.65), sec(4.25)], [0, 20], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Gradient Bar Chart animations
  const bar30H = interpolate(frame, [sec(1.55), sec(2.45)], [0, 420], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const bar20H = interpolate(frame, [sec(3.60), sec(4.30)], [0, 270], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Animated dark trendline arrow connecting Bar 1 ($30B) down to Bar 2 ($20B)
  const arrowDraw = interpolate(frame, [sec(4.05), sec(4.60)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const failStampPop = spring({
    frame: frame - sec(4.55),
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.7 },
  });

  return (
    <AbsoluteFill style={{ opacity: enterOpacity * exitOpacity }}>
      <EditorialGridCanvas variant="cream" arcStyle="single">
        <AbsoluteFill
          style={{
            padding: '85px 120px',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 80,
          }}
        >
          {/* LEFT COLUMN: Editorial Context + Signature Glowing Amber Counter */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: 24,
            }}
          >
            {/* Header row: [সেপ্টেম্বর] + তারা চেয়েছিল */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
              <DashedSelectionBox enterFrame={sec(0.20)} padding="10px 30px">
                <span
                  style={{
                    fontFamily: FONTS.sansBn,
                    fontSize: 42,
                    fontWeight: 800,
                    lineHeight: 1.25,
                    color: COLORS.cobalt,
                  }}
                >
                  সেপ্টেম্বর
                </span>
              </DashedSelectionBox>
              <BlurRevealText enterFrame={sec(0.75)} durationFrames={14} direction="left">
                <span
                  style={{
                    fontFamily: FONTS.serifItalicBn,
                    fontStyle: 'italic',
                    fontSize: 54,
                    lineHeight: 1.32,
                    color: COLORS.ink,
                  }}
                >
                  তারা চেয়েছিল
                </span>
              </BlurRevealText>
            </div>

            {/* Hero Glowing Amber $30B Counter (exact 35,000 glow style!) */}
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: 20,
                opacity: interpolate(dropPhase, [0, 1], [1, 0.42]),
                scale: `${interpolate(dropPhase, [0, 1], [1, 0.68])}`,
                transformOrigin: 'left center',
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.latinSans,
                  fontSize: 162,
                  fontWeight: 900,
                  letterSpacing: '-0.04em',
                  color: COLORS.amber,
                  textShadow: '0 0 38px rgba(245, 158, 27, 0.48)',
                  lineHeight: 1.0,
                }}
              >
                ${Math.round(roll30)}
              </span>
              <span
                style={{
                  fontFamily: FONTS.sansBn,
                  fontSize: 48,
                  fontWeight: 800,
                  color: COLORS.inkSoft,
                }}
              >
                বিলিয়ন ডলার
              </span>
            </div>

            {/* Second Beat: এখন $20B-ও তুলতে পারছে না */}
            {frame >= sec(3.12) && (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  gap: 14,
                  marginTop: -24,
                }}
              >
                <BlurRevealText enterFrame={sec(3.15)} durationFrames={12} direction="up">
                  <span
                    style={{
                      fontFamily: FONTS.serifItalicBn,
                      fontStyle: 'italic',
                      fontSize: 52,
                      lineHeight: 1.32,
                      color: COLORS.ink,
                    }}
                  >
                    এখন তার বদলে...
                  </span>
                </BlurRevealText>

                <div style={{ display: 'flex', alignItems: 'baseline', gap: 20 }}>
                  <span
                    style={{
                      fontFamily: FONTS.latinSans,
                      fontSize: 154,
                      fontWeight: 900,
                      letterSpacing: '-0.04em',
                      color: COLORS.crimsonBright,
                      textShadow: '0 0 34px rgba(220, 53, 34, 0.32)',
                      lineHeight: 1.0,
                    }}
                  >
                    ${Math.round(roll20)}
                  </span>
                  <span
                    style={{
                      fontFamily: FONTS.sansBn,
                      fontSize: 50,
                      fontWeight: 800,
                      color: COLORS.crimsonBright,
                    }}
                  >
                    বিলিয়ন-ও
                  </span>
                </div>

                {frame >= sec(4.52) && (
                  <div
                    style={{
                      marginTop: 6,
                      padding: '12px 34px',
                      backgroundColor: COLORS.crimson,
                      borderRadius: 10,
                      boxShadow: '0 14px 30px rgba(198, 40, 40, 0.28)',
                      scale: `${interpolate(failStampPop, [0, 1], [0.8, 1])}`,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.sansBn,
                        fontSize: 52,
                        fontWeight: 900,
                        lineHeight: 1.25,
                        color: COLORS.white,
                      }}
                    >
                      তুলতে পারছে না
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Reference Multi-Gradient Bar Chart + Thin Black Trend Arrow */}
          <div
            style={{
              width: 740,
              height: 680,
              backgroundColor: 'rgba(255,255,255,0.52)',
              borderRadius: 24,
              border: '2px solid rgba(18,18,18,0.10)',
              boxShadow: '0 24px 55px rgba(18,18,16,0.08)',
              padding: '46px 56px',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            {/* Header inside chart card */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <OpenAILogoSvg size={32} color={COLORS.ink} />
                <span
                  style={{
                    fontFamily: FONTS.latinSans,
                    fontSize: 24,
                    fontWeight: 800,
                    color: COLORS.ink,
                  }}
                >
                  OpenAI Funding Target
                </span>
              </div>
              <span
                style={{
                  fontFamily: FONTS.latinSans,
                  fontSize: 20,
                  fontWeight: 700,
                  color: COLORS.inkMuted,
                }}
              >
                USD (Billions)
              </span>
            </div>

            {/* Chart Plot Area */}
            <div
              style={{
                position: 'relative',
                flex: 1,
                marginTop: 30,
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-around',
                paddingBottom: 64,
                paddingTop: 48,
              }}
            >
              {/* Dashed $30B Target Line */}
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  bottom: 64 + 420,
                  borderTop: '2.5px dashed rgba(27, 22, 168, 0.48)',
                  display: 'flex',
                  justifyContent: 'flex-end',
                }}
              >
                <span
                  style={{
                    marginTop: -34,
                    fontFamily: FONTS.latinSans,
                    fontSize: 20,
                    fontWeight: 800,
                    color: COLORS.cobalt,
                    backgroundColor: COLORS.bgCream,
                    padding: '2px 10px',
                    borderRadius: 6,
                  }}
                >
                  TARGET $30B
                </span>
              </div>

              {/* Baseline */}
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  bottom: 64,
                  height: 3,
                  backgroundColor: COLORS.ink,
                }}
              />

              {/* Bar 1: September Target $30B (Indigo -> Teal Reference Gradient) */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 2 }}>
                <div
                  style={{
                    marginBottom: 12,
                    fontFamily: FONTS.latinSans,
                    fontSize: 34,
                    fontWeight: 900,
                    color: COLORS.cobalt,
                    opacity: bar30H > 40 ? 1 : 0,
                  }}
                >
                  $30B
                </div>
                <div
                  style={{
                    width: 170,
                    height: bar30H,
                    borderRadius: '14px 14px 0 0',
                    background: `linear-gradient(180deg, ${COLORS.indigo} 0%, ${COLORS.teal} 100%)`,
                    boxShadow: '0 14px 30px rgba(74, 78, 232, 0.25)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 12,
                    fontFamily: FONTS.sansBn,
                    fontSize: 28,
                    fontWeight: 800,
                    color: COLORS.ink,
                  }}
                >
                  সেপ্টেম্বর লক্ষ্য
                </div>
              </div>

              {/* Bar 2: Now < $20B (Amber -> Magenta Reference Gradient) */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 2 }}>
                <div
                  style={{
                    marginBottom: 12,
                    fontFamily: FONTS.latinSans,
                    fontSize: 34,
                    fontWeight: 900,
                    color: COLORS.crimsonBright,
                    opacity: bar20H > 40 ? 1 : 0,
                  }}
                >
                  &lt;$20B
                </div>
                <div
                  style={{
                    width: 170,
                    height: bar20H,
                    borderRadius: '14px 14px 0 0',
                    background: `linear-gradient(180deg, ${COLORS.amber} 0%, ${COLORS.magenta} 100%)`,
                    boxShadow: '0 14px 30px rgba(212, 74, 155, 0.28)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 12,
                    fontFamily: FONTS.sansBn,
                    fontSize: 28,
                    fontWeight: 800,
                    color: COLORS.crimson,
                    opacity: bar20H > 10 ? 1 : 0,
                  }}
                >
                  বর্তমান অবস্থা
                </div>
              </div>

              {/* Animated Reference Thin Black Downward Trend Arrow (cleanly routed in the gap between bars) */}
              {arrowDraw > 0.01 && (
                <svg
                  width="628"
                  height="520"
                  viewBox="0 0 628 520"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    pointerEvents: 'none',
                    zIndex: 5,
                  }}
                >
                  <path
                    d="M 264 114 L 372 222"
                    fill="none"
                    stroke={COLORS.ink}
                    strokeWidth="4.2"
                    strokeDasharray="170"
                    strokeDashoffset={170 * (1 - arrowDraw)}
                    strokeLinecap="round"
                  />
                  {arrowDraw > 0.85 && (
                    <polygon
                      points="380,230 358,225 375,208"
                      fill={COLORS.ink}
                    />
                  )}
                </svg>
              )}
            </div>
          </div>
        </AbsoluteFill>
      </EditorialGridCanvas>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 4 (18.00s - 27.35s | 561 frames, local 0 = 18.00s)
 * "আর ঠিক একই সপ্তাহে তাদের সবচেয়ে বড় প্রতিদ্বন্দ্বী অ্যানথ্রপিক নিজে নিজের ট্রেনিং থামিয়ে দিয়েছে—নিজের ইচ্ছায়, কোনো দুর্ঘটনা ছাড়াই।"
 * ============================================================================ */
export const Scene4AnthropicPause: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = interpolate(frame, [sec(9.15), sec(9.35)], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Phase A (0.00s - 3.70s): "ঠিক একই সপ্তাহে তাদের সবচেয়ে বড় প্রতিদ্বন্দ্বী"
  // Phase B (3.70s - 9.35s): "অ্যানথ্রপিক নিজে নিজের ট্রেনিং থামিয়ে দিয়েছে—নিজের ইচ্ছায়, কোনো দুর্ঘটনা ছাড়াই।"
  const phaseB = interpolate(frame, [sec(3.65), sec(3.98)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.35, 0, 0.2, 1),
  });

  const pauseMoment = sec(5.30); // abs 23.30s ("ট্রেনিং থামিয়ে দিয়েছে")
  const isPaused = frame >= pauseMoment;

  // Training progress climbs smoothly, then HARD FREEZES at 67% on pauseMoment!
  const trainPct = interpolate(frame, [sec(4.05), pauseMoment], [38, 67], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pauseBadgePop = spring({
    frame: frame - pauseMoment,
    fps,
    config: { damping: 12, stiffness: 260, mass: 0.7 },
  });

  const shiftConsoleUp = interpolate(frame, [sec(6.55), sec(6.95)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  return (
    <AbsoluteFill style={{ opacity: enterOpacity * exitOpacity }}>
      <EditorialGridCanvas variant="cream" arcStyle="single">
        {/* Signature Purple 4-Point Sparkle Star (top-right corner) */}
        <Sparkle4Point
          size={155}
          rotationDeg={(frame / fps) * 16}
          style={{ position: 'absolute', top: 44, right: 70 }}
        />

        {/* PHASE 4A: Rival Intro + OpenAI VS ? */}
        {phaseB < 0.99 && (
          <AbsoluteFill
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              gap: 32,
              opacity: 1 - phaseB,
              translate: `0px ${interpolate(phaseB, [0, 1], [0, -60])}px`,
            }}
          >
            <BlurRevealText enterFrame={sec(0.25)} durationFrames={15} direction="up">
              <div
                style={{
                  fontFamily: FONTS.serifItalicBn,
                  fontStyle: 'italic',
                  fontSize: 64,
                  lineHeight: 1.32,
                  color: COLORS.inkSoft,
                }}
              >
                আর ঠিক একই সপ্তাহে তাদের
              </div>
            </BlurRevealText>

            <BlurRevealText enterFrame={sec(1.95)} durationFrames={18} direction="left">
              <div
                style={{
                  fontFamily: FONTS.sansBn,
                  fontSize: 112,
                  fontWeight: 900,
                  lineHeight: 1.24,
                  color: COLORS.ink,
                }}
              >
                সবচেয়ে বড় প্রতিদ্বন্দ্বী
              </div>
            </BlurRevealText>

            {/* Clean OpenAI vs ? Teaser Row */}
            <div
              style={{
                marginTop: 26,
                display: 'flex',
                alignItems: 'center',
                gap: 54,
                opacity: interpolate(frame, [sec(2.35), sec(2.65)], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
              }}
            >
              <div
                style={{
                  width: 240,
                  height: 120,
                  borderRadius: 18,
                  backgroundColor: 'rgba(255,255,255,0.75)',
                  border: '2px solid rgba(18,18,18,0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 16,
                  opacity: 0.6,
                }}
              >
                <OpenAILogoSvg size={48} color={COLORS.ink} />
                <span style={{ fontFamily: FONTS.latinSans, fontSize: 30, fontWeight: 800, color: COLORS.ink }}>
                  OpenAI
                </span>
              </div>

              <div
                style={{
                  width: 78,
                  height: 78,
                  borderRadius: '50%',
                  backgroundColor: COLORS.cobalt,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: FONTS.latinSans,
                  fontSize: 28,
                  fontWeight: 900,
                  color: COLORS.white,
                  boxShadow: '0 14px 30px rgba(27,22,168,0.32)',
                }}
              >
                VS
              </div>

              <div
                style={{
                  width: 240,
                  height: 120,
                  borderRadius: 18,
                  backgroundColor: COLORS.white,
                  border: `3px dashed ${COLORS.cobalt}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: FONTS.latinSans,
                  fontSize: 58,
                  fontWeight: 900,
                  color: COLORS.cobalt,
                }}
              >
                ?
              </div>
            </div>
          </AbsoluteFill>
        )}

        {/* PHASE 4B + 4C: Anthropic + Claude + Paused Training Console + Dashed Boxes */}
        {phaseB > 0.01 && (
          <AbsoluteFill
            style={{
              padding: '75px 120px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              opacity: phaseB,
            }}
          >
            {/* Main Two-Column Showcase (lifts gently when bottom dashed cards enter) */}
            <div
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 90,
                translate: `0px ${interpolate(shiftConsoleUp, [0, 1], [0, -90])}px`,
              }}
            >
              {/* Left: Rotating Dotted Circle holding Official Anthropic + Claude Marks */}
              <DottedShowcaseRing size={356} enterFrame={sec(3.75)}>
                <div
                  style={{
                    width: 266,
                    height: 266,
                    borderRadius: '50%',
                    backgroundColor: COLORS.white,
                    boxShadow: '0 22px 50px rgba(18, 18, 16, 0.14)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 14,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                    <AnthropicLogoSvg size={72} color="#191918" />
                    <ClaudeLogoSvg size={72} color={COLORS.claudeTerra} />
                  </div>
                  <span
                    style={{
                      fontFamily: FONTS.latinSans,
                      fontSize: 30,
                      fontWeight: 900,
                      letterSpacing: '0.06em',
                      color: '#191918',
                    }}
                  >
                    ANTHROPIC
                  </span>
                </div>
              </DottedShowcaseRing>

              {/* Right: Giant Blur-Slam Title + Live -> PAUSED AI Training UI */}
              <div
                style={{
                  flex: 1,
                  maxWidth: 940,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  gap: 24,
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: 22 }}>
                  <BlurRevealText enterFrame={sec(4.95)} durationFrames={15} direction="left">
                    <span
                      style={{
                        fontFamily: FONTS.sansBn,
                        fontSize: 88,
                        fontWeight: 900,
                        lineHeight: 1.24,
                        color: COLORS.ink,
                      }}
                    >
                      ট্রেনিং
                    </span>
                  </BlurRevealText>
                  <BlurRevealText enterFrame={pauseMoment} durationFrames={16} direction="left">
                    <span
                      style={{
                        fontFamily: FONTS.sansBn,
                        fontSize: 88,
                        fontWeight: 900,
                        lineHeight: 1.24,
                        color: COLORS.cobalt,
                      }}
                    >
                      থামিয়ে দিয়েছে
                    </span>
                  </BlurRevealText>
                </div>

                {/* Clean AI Training Console Card */}
                <div
                  style={{
                    width: '100%',
                    backgroundColor: COLORS.white,
                    borderRadius: 20,
                    border: isPaused
                      ? `2.5px solid ${COLORS.cobalt}`
                      : '2px solid rgba(18,18,18,0.12)',
                    boxShadow: isPaused
                      ? '0 22px 54px rgba(27, 22, 168, 0.16)'
                      : '0 20px 44px rgba(18, 18, 16, 0.10)',
                    padding: '28px 34px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 18,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                      <ClaudeLogoSvg size={30} color={COLORS.claudeTerra} />
                      <span
                        style={{
                          fontFamily: FONTS.latinSans,
                          fontSize: 22,
                          fontWeight: 800,
                          color: COLORS.ink,
                          letterSpacing: '0.04em',
                        }}
                      >
                        AI MODEL TRAINING RUN
                      </span>
                    </div>

                    {/* Status Pill: RUNNING -> PAUSED */}
                    <div
                      style={{
                        padding: '8px 20px',
                        borderRadius: 999,
                        backgroundColor: isPaused ? COLORS.cobalt : '#E6F6F0',
                        color: isPaused ? COLORS.white : COLORS.emerald,
                        fontFamily: FONTS.latinSans,
                        fontSize: 18,
                        fontWeight: 900,
                        letterSpacing: '0.08em',
                        scale: isPaused
                          ? `${interpolate(pauseBadgePop, [0, 1], [1.28, 1])}`
                          : '1',
                      }}
                    >
                      {isPaused ? '⏸ PAUSED' : '● RUNNING'}
                    </div>
                  </div>

                  {/* Training Progress Bar */}
                  <div
                    style={{
                      width: '100%',
                      height: 26,
                      borderRadius: 999,
                      backgroundColor: '#ECEAE3',
                      overflow: 'hidden',
                      position: 'relative',
                    }}
                  >
                    <div
                      style={{
                        width: `${trainPct}%`,
                        height: '100%',
                        borderRadius: 999,
                        background: isPaused
                          ? `linear-gradient(90deg, ${COLORS.cobalt}, ${COLORS.purpleLight})`
                          : `linear-gradient(90deg, ${COLORS.teal}, ${COLORS.indigo})`,
                      }}
                    />
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontFamily: FONTS.latinSans,
                      fontSize: 18,
                      fontWeight: 700,
                      color: COLORS.inkMuted,
                    }}
                  >
                    <span>{isPaused ? 'Status: Voluntarily Halted' : 'Compute Cluster Active'}</span>
                    <span style={{ color: isPaused ? COLORS.cobalt : COLORS.ink }}>
                      {Math.round(trainPct)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* PHASE 4C: Two Side-by-Side Signature Dashed Selection Boxes */}
            {frame >= sec(6.62) && (
              <div
                style={{
                  position: 'absolute',
                  bottom: 112,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 56,
                }}
              >
                <DashedSelectionBox enterFrame={sec(6.64)} padding="20px 54px">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                    <div
                      style={{
                        width: 16,
                        height: 16,
                        borderRadius: '50%',
                        backgroundColor: COLORS.cobalt,
                      }}
                    />
                    <span
                      style={{
                        fontFamily: FONTS.serifItalicBn,
                        fontStyle: 'italic',
                        fontSize: 56,
                        lineHeight: 1.30,
                        color: COLORS.ink,
                      }}
                    >
                      নিজের ইচ্ছায়
                    </span>
                  </div>
                </DashedSelectionBox>

                {frame >= sec(7.78) && (
                  <DashedSelectionBox enterFrame={sec(7.80)} padding="20px 54px">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                      <div
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: '50%',
                          backgroundColor: COLORS.emerald,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: COLORS.white,
                          fontFamily: FONTS.latinSans,
                          fontSize: 20,
                          fontWeight: 900,
                        }}
                      >
                        ✓
                      </div>
                      <span
                        style={{
                          fontFamily: FONTS.serifItalicBn,
                          fontStyle: 'italic',
                          fontSize: 56,
                          lineHeight: 1.30,
                          color: COLORS.ink,
                        }}
                      >
                        কোনো দুর্ঘটনা ছাড়াই
                      </span>
                    </div>
                  </DashedSelectionBox>
                )}
              </div>
            )}
          </AbsoluteFill>
        )}
      </EditorialGridCanvas>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 5 (27.30s - 30.88s | 215 frames, local 0 = 27.30s)
 * "একদিকে টাকার টানাপোড়েন, আরেকদিকে নিজের হাতে ব্রেক।"
 * Signature 16:9 Split-Screen Slide
 * ============================================================================ */
export const Scene5SplitContrast: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftSlide = spring({
    frame,
    fps,
    config: { damping: 17, stiffness: 210, mass: 0.8 },
  });
  const rightSlide = spring({
    frame: frame - sec(1.60),
    fps,
    config: { damping: 17, stiffness: 210, mass: 0.8 },
  });
  const dividerH = interpolate(frame, [sec(1.55), sec(1.90)], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = interpolate(frame, [sec(3.38), sec(3.58)], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const brakePop = spring({
    frame: frame - sec(2.85),
    fps,
    config: { damping: 12, stiffness: 260, mass: 0.7 },
  });

  return (
    <AbsoluteFill style={{ opacity: exitOpacity }}>
      <EditorialGridCanvas variant="cream" arcStyle="none">
        <div style={{ display: 'flex', width: '100%', height: '100%', position: 'relative' }}>
          {/* LEFT HALF: OpenAI — টাকার টানাপোড়েন */}
          <div
            style={{
              width: '50%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 30,
              padding: '80px 70px',
              backgroundColor: 'rgba(245, 158, 27, 0.06)',
              borderTop: `12px solid ${COLORS.amber}`,
              translate: `${interpolate(leftSlide, [0, 1], [-960, 0])}px 0px`,
            }}
          >
            <div
              style={{
                width: 176,
                height: 176,
                borderRadius: '50%',
                backgroundColor: COLORS.white,
                boxShadow: '0 20px 44px rgba(18, 18, 16, 0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <OpenAILogoSvg size={94} color={COLORS.ink} />
            </div>

            <div
              style={{
                fontFamily: FONTS.serifItalicBn,
                fontStyle: 'italic',
                fontSize: 48,
                lineHeight: 1.3,
                color: COLORS.inkSoft,
              }}
            >
              একদিকে
            </div>

            <div
              style={{
                fontFamily: FONTS.sansBn,
                fontSize: 78,
                fontWeight: 900,
                lineHeight: 1.24,
                color: COLORS.ink,
                textAlign: 'center',
              }}
            >
              টাকার টানাপোড়েন
            </div>

            <div
              style={{
                padding: '12px 34px',
                borderRadius: 999,
                backgroundColor: COLORS.amber,
                color: COLORS.white,
                fontFamily: FONTS.latinSans,
                fontSize: 30,
                fontWeight: 900,
                boxShadow: '0 12px 26px rgba(245, 158, 27, 0.35)',
              }}
            >
              $30B  ↘  &lt;$20B
            </div>
          </div>

          {/* CENTER VERTICAL DASHED DIVIDER */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 0,
              width: 0,
              height: `${dividerH}%`,
              borderLeft: '3px dashed rgba(18, 18, 18, 0.35)',
              zIndex: 10,
            }}
          />

          {/* RIGHT HALF: Anthropic — নিজের হাতে ব্রেক */}
          <div
            style={{
              width: '50%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 30,
              padding: '80px 70px',
              backgroundColor: 'rgba(27, 22, 168, 0.055)',
              borderTop: `12px solid ${COLORS.cobalt}`,
              translate: `${interpolate(rightSlide, [0, 1], [960, 0])}px 0px`,
              opacity: frame >= sec(1.58) ? 1 : 0,
            }}
          >
            <div
              style={{
                width: 176,
                height: 176,
                borderRadius: '50%',
                backgroundColor: COLORS.white,
                boxShadow: '0 20px 44px rgba(27, 22, 168, 0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 14,
              }}
            >
              <AnthropicLogoSvg size={58} color="#191918" />
              <ClaudeLogoSvg size={58} color={COLORS.claudeTerra} />
            </div>

            <div
              style={{
                fontFamily: FONTS.serifItalicBn,
                fontStyle: 'italic',
                fontSize: 48,
                lineHeight: 1.3,
                color: COLORS.inkSoft,
              }}
            >
              আরেকদিকে
            </div>

            <div
              style={{
                fontFamily: FONTS.sansBn,
                fontSize: 78,
                fontWeight: 900,
                lineHeight: 1.24,
                color: COLORS.cobalt,
                textAlign: 'center',
              }}
            >
              নিজের হাতে ব্রেক
            </div>

            <div
              style={{
                padding: '12px 34px',
                borderRadius: 999,
                backgroundColor: COLORS.cobalt,
                color: COLORS.white,
                fontFamily: FONTS.latinSans,
                fontSize: 28,
                fontWeight: 900,
                letterSpacing: '0.06em',
                boxShadow: '0 12px 26px rgba(27, 22, 168, 0.30)',
                scale: `${frame >= sec(2.85) ? interpolate(brakePop, [0, 1], [1.18, 1]) : 1}`,
              }}
            >
              ⏸  TRAINING PAUSED
            </div>
          </div>
        </div>
      </EditorialGridCanvas>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 6 (30.85s - 39.50s | 519 frames, local 0 = 30.85s)
 * "আজকের ভিডিওতে পুরো গল্পটা পানির মতো পরিষ্কার করে বলব—কী ঘটেছে, কেন ঘটেছে, আর এতে আপনার লাভ কী, ক্ষতি কী।"
 * Exact Beat 6 (Crossing arcs + blurred purple corner stars) -> Beat 7 (Dashed cards + 3D Target Bullseye!)
 * ============================================================================ */
export const Scene6PayoffFinale: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Transition from Beat 6A (0.0s - 3.80s) to Beat 6B (3.80s - 8.65s)
  const finalePhase = interpolate(frame, [sec(3.75), sec(4.12)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.32, 0, 0.2, 1),
  });

  const labhPop = spring({
    frame: frame - sec(7.15),
    fps,
    config: { damping: 14, stiffness: 240, mass: 0.7 },
  });
  const khotiPop = spring({
    frame: frame - sec(7.52),
    fps,
    config: { damping: 14, stiffness: 240, mass: 0.7 },
  });

  return (
    <AbsoluteFill style={{ opacity: enterOpacity }}>
      <EditorialGridCanvas variant="cream" arcStyle="cross">
        {/* Beat 6 Signature Softly Blurred Purple 4-Point Corner Stars */}
        <Sparkle4Point
          size={170}
          blurPx={1}
          rotationDeg={12 + (frame / fps) * 8}
          style={{ position: 'absolute', top: 52, left: 68, opacity: 0.88 }}
        />
        <Sparkle4Point
          size={210}
          blurPx={8}
          rotationDeg={-18 - (frame / fps) * 6}
          style={{ position: 'absolute', bottom: 26, right: 44, opacity: 0.72 }}
        />

        {/* BEAT 6A: "আজকের ভিডিওতে পুরো গল্পটা পানির মতো পরিষ্কার করে বলব" */}
        {finalePhase < 0.99 && (
          <AbsoluteFill
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              gap: 26,
              padding: '0 140px',
              opacity: 1 - finalePhase,
              translate: `0px ${interpolate(finalePhase, [0, 1], [0, -75])}px`,
            }}
          >
            <BlurRevealText enterFrame={sec(0.15)} durationFrames={16} direction="up">
              <div
                style={{
                  fontFamily: FONTS.serifItalicBn,
                  fontStyle: 'italic',
                  fontSize: 64,
                  lineHeight: 1.32,
                  color: COLORS.inkSoft,
                  textAlign: 'center',
                }}
              >
                আজকের ভিডিওতে পুরো গল্পটা
              </div>
            </BlurRevealText>

            <BlurRevealText enterFrame={sec(1.75)} durationFrames={18} direction="left">
              <div
                style={{
                  fontFamily: FONTS.sansBn,
                  fontSize: 118,
                  fontWeight: 900,
                  lineHeight: 1.24,
                  color: COLORS.steelBlue,
                  textAlign: 'center',
                }}
              >
                পানির মতো পরিষ্কার
              </div>
            </BlurRevealText>

            <BlurRevealText enterFrame={sec(2.80)} durationFrames={14} direction="up">
              <div
                style={{
                  fontFamily: FONTS.serifItalicBn,
                  fontStyle: 'italic',
                  fontSize: 52,
                  lineHeight: 1.32,
                  color: COLORS.inkMuted,
                }}
              >
                করে বলব —
              </div>
            </BlurRevealText>
          </AbsoluteFill>
        )}

        {/* BEAT 6B: 3 Dashed Payoff Cards (Left) + 3D Target Bullseye Finale (Right) */}
        {finalePhase > 0.01 && (
          <AbsoluteFill
            style={{
              padding: '90px 120px',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 70,
              opacity: finalePhase,
            }}
          >
            {/* LEFT COLUMN: 3 Stacked Dashed Selection Cards */}
            <div
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: 34,
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.serifItalicBn,
                  fontStyle: 'italic',
                  fontSize: 44,
                  color: COLORS.inkMuted,
                  marginBottom: 4,
                }}
              >
                আজকের ভিডিওতে জানবেন —
              </div>

              {/* Card 01: কী ঘটেছে? (34.80s -> rel 3.95s) */}
              {frame >= sec(3.92) && (
                <DashedSelectionBox
                  enterFrame={sec(3.94)}
                  padding="22px 44px"
                  style={{ width: 880, justifyContent: 'flex-start' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
                    <span
                      style={{
                        fontFamily: FONTS.latinSans,
                        fontSize: 34,
                        fontWeight: 900,
                        color: COLORS.white,
                        backgroundColor: COLORS.cobalt,
                        padding: '6px 18px',
                        borderRadius: 8,
                      }}
                    >
                      01
                    </span>
                    <span
                      style={{
                        fontFamily: FONTS.sansBn,
                        fontSize: 64,
                        fontWeight: 900,
                        lineHeight: 1.25,
                        color: COLORS.ink,
                      }}
                    >
                      কী ঘটেছে?
                    </span>
                  </div>
                </DashedSelectionBox>
              )}

              {/* Card 02: কেন ঘটেছে? (35.65s -> rel 4.80s) */}
              {frame >= sec(4.78) && (
                <DashedSelectionBox
                  enterFrame={sec(4.80)}
                  padding="22px 44px"
                  style={{ width: 880, justifyContent: 'flex-start' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
                    <span
                      style={{
                        fontFamily: FONTS.latinSans,
                        fontSize: 34,
                        fontWeight: 900,
                        color: COLORS.white,
                        backgroundColor: COLORS.purpleDark,
                        padding: '6px 18px',
                        borderRadius: 8,
                      }}
                    >
                      02
                    </span>
                    <span
                      style={{
                        fontFamily: FONTS.sansBn,
                        fontSize: 64,
                        fontWeight: 900,
                        lineHeight: 1.25,
                        color: COLORS.ink,
                      }}
                    >
                      কেন ঘটেছে?
                    </span>
                  </div>
                </DashedSelectionBox>
              )}

              {/* Card 03: আপনার লাভ কী, ক্ষতি কী? (37.25s -> rel 6.40s) */}
              {frame >= sec(6.38) && (
                <DashedSelectionBox
                  enterFrame={sec(6.40)}
                  padding="22px 44px"
                  style={{ width: 880, justifyContent: 'flex-start' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 22, flexWrap: 'nowrap' }}>
                    <span
                      style={{
                        fontFamily: FONTS.latinSans,
                        fontSize: 34,
                        fontWeight: 900,
                        color: COLORS.white,
                        backgroundColor: COLORS.steelBlue,
                        padding: '6px 18px',
                        borderRadius: 8,
                      }}
                    >
                      03
                    </span>
                    <span
                      style={{
                        fontFamily: FONTS.serifItalicBn,
                        fontStyle: 'italic',
                        fontSize: 50,
                        lineHeight: 1.28,
                        color: COLORS.ink,
                      }}
                    >
                      আপনার
                    </span>

                    {/* Emerald লাভ কী pill */}
                    <span
                      style={{
                        fontFamily: FONTS.sansBn,
                        fontSize: 50,
                        fontWeight: 900,
                        lineHeight: 1.25,
                        color: COLORS.emerald,
                        backgroundColor: COLORS.emeraldSoft,
                        padding: '4px 20px',
                        borderRadius: 12,
                        border: `2px solid ${COLORS.emerald}`,
                        opacity: interpolate(frame, [sec(7.10), sec(7.24)], [0.25, 1], {
                          extrapolateLeft: 'clamp',
                          extrapolateRight: 'clamp',
                        }),
                        scale: `${frame >= sec(7.15) ? interpolate(labhPop, [0, 1], [1.14, 1]) : 1}`,
                      }}
                    >
                      লাভ কী
                    </span>

                    {/* Crimson ক্ষতি কী pill */}
                    <span
                      style={{
                        fontFamily: FONTS.sansBn,
                        fontSize: 50,
                        fontWeight: 900,
                        lineHeight: 1.25,
                        color: COLORS.crimson,
                        backgroundColor: COLORS.crimsonSoft,
                        padding: '4px 20px',
                        borderRadius: 12,
                        border: `2px solid ${COLORS.crimson}`,
                        opacity: interpolate(frame, [sec(7.48), sec(7.62)], [0.25, 1], {
                          extrapolateLeft: 'clamp',
                          extrapolateRight: 'clamp',
                        }),
                        scale: `${frame >= sec(7.52) ? interpolate(khotiPop, [0, 1], [1.14, 1]) : 1}`,
                      }}
                    >
                      ক্ষতি কী?
                    </span>
                  </div>
                </DashedSelectionBox>
              )}
            </div>

            {/* RIGHT COLUMN: Exact Beat 7 Homage — 3D Target & Bullseye Arrow Impact! */}
            <div
              style={{
                width: 520,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <TargetBullseye3D enterFrame={sec(4.40)} arrowHitFrame={sec(8.13)} />
            </div>
          </AbsoluteFill>
        )}
      </EditorialGridCanvas>
    </AbsoluteFill>
  );
};
