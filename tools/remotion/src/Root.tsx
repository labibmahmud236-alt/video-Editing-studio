import React from 'react';
import { Composition } from 'remotion';
import { SampleClip } from './SampleClip';
import { AI_INTRO_DURATION_FRAMES, AiIntroVideo } from './ai-intro/AiIntroVideo';
import { FPS } from './ai-intro/tokens';
import { FullBeatsDeck, TOTAL_SLIDE_FRAMES } from './ai-full/FullBeatsDeck';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AiIntroHook"
        component={AiIntroVideo}
        durationInFrames={AI_INTRO_DURATION_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="FullBeatsDeck"
        component={FullBeatsDeck}
        durationInFrames={TOTAL_SLIDE_FRAMES}
        fps={1}
        width={1920}
        height={1080}
      />
      <Composition
        id="SampleClip"
        component={SampleClip}
        durationInFrames={60}
        fps={30}
        width={1280}
        height={720}
      />
    </>
  );
};
