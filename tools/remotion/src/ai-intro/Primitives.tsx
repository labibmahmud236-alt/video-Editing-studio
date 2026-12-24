import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS } from './tokens';

/**
 * Editorial graph-paper background closely matching 67b0c4e3..._720w.mp4:
 * Warm cream paper + crisp thin square grid + subtle radial vignette + gentle floating grey crescent arcs.
 */
export const EditorialGridCanvas: React.FC<{
  variant?: 'bright' | 'cream';
  arcStyle?: 'single' | 'cross' | 'none';
  children: React.ReactNode;
}> = ({ variant = 'cream', arcStyle = 'single', children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const bgColor = variant === 'bright' ? COLORS.bgBright : COLORS.bgCream;
  const lineColor = variant === 'bright' ? COLORS.gridLineLight : COLORS.gridLine;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bgColor,
        overflow: 'hidden',
        backgroundImage: `
          linear-gradient(to right, ${lineColor} 1.2px, transparent 1.2px),
          linear-gradient(to bottom, ${lineColor} 1.2px, transparent 1.2px)
        `,
        backgroundSize: '48px 48px',
        backgroundPosition: '24px 24px',
      }}
    >
      {/* Soft organic paper vignette matching reference corners */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background:
            variant === 'bright'
              ? 'radial-gradient(circle at 50% 48%, rgba(255,255,255,0) 55%, rgba(165,160,148,0.12) 100%)'
              : 'radial-gradient(circle at 50% 48%, rgba(255,255,255,0.22) 0%, rgba(236,234,227,0) 58%, rgba(140,134,122,0.20) 100%)',
        }}
      />

      {/* Subtle sweeping grey crescent ribbon arcs from reference */}
      {arcStyle === 'single' && (
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            opacity: 0.9,
          }}
        >
          <path
            d={`M -120 ${860 + Math.sin(t * 0.7) * 18} Q 960 ${620 + Math.cos(t * 0.5) * 22} 2040 ${110 + Math.sin(t * 0.6) * 18}`}
            fill="none"
            stroke="rgba(165,162,155,0.25)"
            strokeWidth="36"
            strokeLinecap="round"
          />
        </svg>
      )}

      {arcStyle === 'cross' && (
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
          }}
        >
          <path
            d={`M -120 ${120 + Math.sin(t * 0.6) * 16} Q 860 ${660 + Math.cos(t * 0.5) * 18} 2040 ${940 + Math.sin(t * 0.4) * 16}`}
            fill="none"
            stroke="rgba(165,162,155,0.24)"
            strokeWidth="34"
          />
          <path
            d={`M -100 ${960 + Math.cos(t * 0.5) * 16} Q 980 ${520 + Math.sin(t * 0.6) * 18} 2020 ${130 + Math.cos(t * 0.4) * 16}`}
            fill="none"
            stroke="rgba(165,162,155,0.22)"
            strokeWidth="30"
          />
        </svg>
      )}

      {children}
    </AbsoluteFill>
  );
};

/**
 * 3D glossy lime-green sphere from Beat 1 ("Did You Know?") of the reference video.
 */
export const GlossySphere3D: React.FC<{
  size?: number;
  style?: React.CSSProperties;
}> = ({ size = 112, style }) => {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: `radial-gradient(circle at 32% 28%, #E4FA84 0%, ${COLORS.limeLight} 26%, ${COLORS.limeMid} 62%, ${COLORS.limeDark} 100%)`,
        boxShadow: '0 18px 34px rgba(18, 28, 8, 0.28), inset -8px -10px 18px rgba(42, 74, 4, 0.35)',
        ...style,
      }}
    />
  );
};

/**
 * Purple-magenta 4-point curved sparkle star matching Beats 4 & 6 of the reference.
 */
export const Sparkle4Point: React.FC<{
  size?: number;
  blurPx?: number;
  rotationDeg?: number;
  style?: React.CSSProperties;
}> = ({ size = 130, blurPx = 0, rotationDeg = 0, style }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      style={{
        rotate: `${rotationDeg}deg`,
        filter: blurPx > 0
          ? `blur(${blurPx}px) drop-shadow(0 12px 18px rgba(90, 14, 140, 0.25))`
          : 'drop-shadow(0 10px 16px rgba(90, 14, 140, 0.28))',
        ...style,
      }}
    >
      <defs>
        <linearGradient id="sparkleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={COLORS.purpleLight} />
          <stop offset="100%" stopColor={COLORS.purpleDark} />
        </linearGradient>
      </defs>
      <path
        d="M60 4 C64 40 80 56 116 60 C80 64 64 80 60 116 C56 80 40 64 4 60 C40 56 56 40 60 4 Z"
        fill="url(#sparkleGrad)"
      />
    </svg>
  );
};

/**
 * Signature Figma/Illustrator dashed selection box with 4 crisp square black corner handles
 * (exact match to [ Faster ] [ Sharper ] [ Effective ] in the reference!).
 */
export const DashedSelectionBox: React.FC<{
  enterFrame?: number;
  padding?: string;
  bg?: string;
  borderColor?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({
  enterFrame = 0,
  padding = '16px 40px',
  bg = 'rgba(255, 255, 255, 0.42)',
  borderColor = '#2A2A28',
  children,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rel = frame - enterFrame;

  const prog = spring({
    frame: rel,
    fps,
    config: { damping: 16, stiffness: 240, mass: 0.7 },
  });

  const opacity = interpolate(rel, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scale = interpolate(prog, [0, 1], [0.84, 1]);
  const y = interpolate(prog, [0, 1], [22, 0]);

  const handleSize = 11;
  const handleBase: React.CSSProperties = {
    position: 'absolute',
    width: handleSize,
    height: handleSize,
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
        opacity,
        scale: `${scale}`,
        translate: `0px ${y}px`,
        ...style,
      }}
    >
      <div style={{ ...handleBase, top: -6, left: -6 }} />
      <div style={{ ...handleBase, top: -6, right: -6 }} />
      <div style={{ ...handleBase, bottom: -6, left: -6 }} />
      <div style={{ ...handleBase, bottom: -6, right: -6 }} />
      {children}
    </div>
  );
};

/**
 * Reference-exact directional motion-blur text reveal ("research" / "Problem Solving" slam).
 */
export const BlurRevealText: React.FC<{
  enterFrame: number;
  durationFrames?: number;
  direction?: 'left' | 'up' | 'right';
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({
  enterFrame,
  durationFrames = 18,
  direction = 'up',
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const rel = frame - enterFrame;
  const p = interpolate(rel, [0, durationFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ease = 1 - Math.pow(1 - p, 3);

  const blur = interpolate(ease, [0, 1], [16, 0]);
  const opacity = interpolate(rel, [0, Math.min(10, durationFrames)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const dx =
    direction === 'left'
      ? interpolate(ease, [0, 1], [-48, 0])
      : direction === 'right'
        ? interpolate(ease, [0, 1], [48, 0])
        : 0;
  const dy = direction === 'up' ? interpolate(ease, [0, 1], [36, 0]) : 0;

  return (
    <div
      style={{
        opacity,
        filter: blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : 'none',
        translate: `${dx.toFixed(1)}px ${dy.toFixed(1)}px`,
        willChange: 'opacity, filter, translate',
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Rotating dashed showcase circle from Beat 3 ("Your Brain") of the reference.
 */
export const DottedShowcaseRing: React.FC<{
  size?: number;
  enterFrame?: number;
  children: React.ReactNode;
}> = ({ size = 340, enterFrame = 0, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rel = frame - enterFrame;

  const pop = spring({
    frame: rel,
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.8 },
  });
  const rot = (frame / fps) * 7; // slow dignified rotation

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        scale: `${interpolate(pop, [0, 1], [0.75, 1])}`,
        opacity: interpolate(rel, [0, 10], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        }),
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{
          position: 'absolute',
          inset: 0,
          rotate: `${rot}deg`,
        }}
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
};

/** Official OpenAI SVG vector (from Simple Icons) */
export const OpenAILogoSvg: React.FC<{ size?: number; color?: string }> = ({
  size = 80,
  color = '#111111',
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
  </svg>
);

/** Official Anthropic SVG vector (from Simple Icons) */
export const AnthropicLogoSvg: React.FC<{ size?: number; color?: string }> = ({
  size = 64,
  color = '#191918',
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M17.3041 3.541h-3.6718l6.696 16.918H24Zm-10.6082 0L0 20.459h3.7442l1.3693-3.5527h7.0052l1.3693 3.5528h3.7442L10.5363 3.5409Zm-.3712 10.2232 2.2914-5.9456 2.2914 5.9456Z" />
  </svg>
);

/** Official Claude Starburst SVG vector (from Simple Icons) */
export const ClaudeLogoSvg: React.FC<{ size?: number; color?: string }> = ({
  size = 64,
  color = COLORS.claudeTerra,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" />
  </svg>
);

/**
 * 3D-perspective concentric red/white target + flying bullseye arrow (Beat 7 finale homage!).
 */
export const TargetBullseye3D: React.FC<{
  enterFrame: number;
  arrowHitFrame: number;
}> = ({ enterFrame, arrowHitFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const targetPop = spring({
    frame: frame - enterFrame,
    fps,
    config: { damping: 14, stiffness: 160, mass: 0.9 },
  });

  const arrowFlight = interpolate(frame, [arrowHitFrame - 14, arrowHitFrame], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const arrowX = interpolate(arrowFlight, [0, 1], [460, 0]);
  const arrowOpacity = interpolate(frame, [arrowHitFrame - 15, arrowHitFrame - 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Subtle recoil wobble on hit
  const hitRel = Math.max(0, frame - arrowHitFrame);
  const recoil =
    frame >= arrowHitFrame
      ? Math.sin(hitRel * 0.9) * Math.exp(-hitRel * 0.14) * 5
      : 0;

  const rippleProg = interpolate(frame, [arrowHitFrame, arrowHitFrame + 28], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'relative',
        width: 480,
        height: 480,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        scale: `${interpolate(targetPop, [0, 1], [0.65, 1])}`,
        opacity: interpolate(frame - enterFrame, [0, 12], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        }),
      }}
    >
      {/* 3D Perspective Target Disc */}
      <svg
        width="440"
        height="440"
        viewBox="0 0 440 440"
        style={{
          filter: 'drop-shadow(-14px 22px 28px rgba(18, 18, 16, 0.24))',
          rotate: `${recoil * 0.4}deg`,
        }}
      >
        {/* 3D rim thickness on left */}
        <ellipse cx="204" cy="220" rx="142" ry="184" fill="#3B3A38" />
        <ellipse cx="212" cy="220" rx="142" ry="184" fill="#E6E4DF" />
        {/* Concentric rings */}
        <ellipse cx="216" cy="220" rx="134" ry="174" fill="#F8F7F4" />
        <ellipse cx="218" cy="220" rx="112" ry="145" fill="#B81F25" />
        <ellipse cx="220" cy="220" rx="84" ry="109" fill="#F8F7F4" />
        <ellipse cx="222" cy="220" rx="56" ry="72" fill="#B81F25" />
        <ellipse cx="224" cy="220" rx="28" ry="36" fill="#F8F7F4" />
        <ellipse cx="225" cy="220" rx="12" ry="16" fill="#B81F25" />
        {/* Impact ripple ring */}
        {frame >= arrowHitFrame && (
          <ellipse
            cx="225"
            cy="220"
            rx={14 + rippleProg * 110}
            ry={18 + rippleProg * 140}
            fill="none"
            stroke={COLORS.cobalt}
            strokeWidth={4 * (1 - rippleProg)}
            opacity={0.75 * (1 - rippleProg)}
          />
        )}
      </svg>

      {/* Sleek Arrow flying dead-center into bullseye */}
      <svg
        width="320"
        height="80"
        viewBox="0 0 320 80"
        style={{
          position: 'absolute',
          left: 222,
          top: 204,
          opacity: arrowOpacity,
          translate: `${arrowX}px ${recoil * 0.35}px`,
          filter: 'drop-shadow(0 8px 12px rgba(0,0,0,0.22))',
        }}
      >
        {/* Steel tip embedded at left */}
        <polygon points="0,40 24,33 24,47" fill="#333333" />
        {/* Wooden/metallic shaft */}
        <rect x="20" y="36.5" width="236" height="7" rx="3.5" fill="#5A4634" />
        <rect x="20" y="36.5" width="236" height="2.2" fill="#8C7158" />
        {/* Fletching feathers */}
        <polygon points="244,36 296,18 286,36" fill={COLORS.steelBlue} />
        <polygon points="244,44 296,62 286,44" fill={COLORS.crimson} />
        <polygon points="256,36 306,24 296,36" fill="#1B16A8" />
      </svg>

      {/* Crisp caption badge beneath target */}
      <div
        style={{
          position: 'absolute',
          bottom: 4,
          fontFamily: FONTS.latinSans,
          fontSize: 22,
          fontWeight: 800,
          letterSpacing: '0.16em',
          color: COLORS.steelBlue,
          textTransform: 'uppercase',
          opacity: interpolate(frame, [arrowHitFrame, arrowHitFrame + 14], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        FULL BREAKDOWN
      </div>
    </div>
  );
};
