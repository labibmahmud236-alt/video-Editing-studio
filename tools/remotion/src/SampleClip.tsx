import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

export const SampleClip: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const scale = interpolate(frame, [0, 60], [0.95, 1.05]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0f172a',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          color: '#f8fafc',
          fontSize: 56,
          fontWeight: 700,
          opacity,
          transform: `scale(${scale})`,
        }}
      >
        AI Video Studio — Remotion Test
      </div>
    </AbsoluteFill>
  );
};
