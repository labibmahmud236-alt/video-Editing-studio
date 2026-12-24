import React, { useEffect, useState } from 'react';
import { AbsoluteFill, useCurrentFrame, useDelayRender } from 'remotion';
import { ensureStudioFontsLoaded } from '../ai-intro/fonts';
import { BeatCardFrame } from './BeatRenderer';
import { TransitionKind, VideoBeat } from './BeatTypes';
import { BEATS_PART_A } from './beats_partA';
import { BEATS_PART_B } from './beats_partB';

export const RAW_BEATS: VideoBeat[] = [...BEATS_PART_A, ...BEATS_PART_B];

export interface ExpandedSlide {
  frameIndex: number;
  beatId: string;
  stage: 1 | 2;
  startSec: number;
  endSec: number;
  transition: TransitionKind;
  beatIndex: number;
  beat: VideoBeat;
}

/**
 * Automatically expands every beat >= 6.8s (non-chapter) into a crisp 2-stage progressive reveal
 * so new visual information lands on screen every ~3–5 seconds across the entire 18m 20s video!
 */
export const EXPANDED_SLIDES: ExpandedSlide[] = (() => {
  const out: ExpandedSlide[] = [];
  let frameIndex = 0;
  RAW_BEATS.forEach((beat, beatIndex) => {
    const dur = beat.endSec - beat.startSec;
    const splitIntoTwo = beat.layout.kind !== 'chapter' && dur >= 6.8;
    if (splitIntoTwo) {
      const mid = +(beat.startSec + dur * 0.38).toFixed(2);
      out.push({
        frameIndex: frameIndex++,
        beatId: `${beat.id}_s1`,
        stage: 1,
        startSec: beat.startSec,
        endSec: mid,
        transition: beat.transition,
        beatIndex,
        beat,
      });
      out.push({
        frameIndex: frameIndex++,
        beatId: `${beat.id}_s2`,
        stage: 2,
        startSec: mid,
        endSec: beat.endSec,
        transition: 'fade', // keeps grid 100% locked while Stage 2 elements materialize!
        beatIndex,
        beat,
      });
    } else {
      out.push({
        frameIndex: frameIndex++,
        beatId: `${beat.id}_s2`,
        stage: 2,
        startSec: beat.startSec,
        endSec: beat.endSec,
        transition: beat.transition,
        beatIndex,
        beat,
      });
    }
  });
  return out;
})();

export const TOTAL_SLIDE_FRAMES = EXPANDED_SLIDES.length;

export const FullBeatsDeck: React.FC = () => {
  const frame = useCurrentFrame();
  const { delayRender, continueRender, cancelRender } = useDelayRender();
  const [fontHandle] = useState(() => delayRender('Loading local Bengali & Latin fonts'));

  useEffect(() => {
    ensureStudioFontsLoaded()
      .then(() => continueRender(fontHandle))
      .catch((err) => cancelRender(err));
  }, [fontHandle, continueRender, cancelRender]);

  const item = EXPANDED_SLIDES[Math.min(frame, EXPANDED_SLIDES.length - 1)];
  return (
    <AbsoluteFill>
      <BeatCardFrame beat={item.beat} index={item.beatIndex} totalDuration={1099.6} stage={item.stage} />
    </AbsoluteFill>
  );
};
