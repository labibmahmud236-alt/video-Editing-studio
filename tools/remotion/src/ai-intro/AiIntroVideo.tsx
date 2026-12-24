import React, { useEffect, useState } from 'react';
import { AbsoluteFill, Sequence, staticFile, useDelayRender } from 'remotion';
import { Audio } from '@remotion/media';
import { ensureStudioFontsLoaded } from './fonts';
import {
  Scene1Hook,
  Scene2OpenAI,
  Scene3FundingDrop,
  Scene4AnthropicPause,
  Scene5SplitContrast,
  Scene6PayoffFinale,
} from './Scenes';
import { sec } from './tokens';

export const AI_INTRO_DURATION_FRAMES = sec(39.9); // 2394 frames @ 60 fps

export const AiIntroVideo: React.FC = () => {
  const { delayRender, continueRender, cancelRender } = useDelayRender();
  const [fontHandle] = useState(() => delayRender('Loading local Bengali & Latin fonts'));

  useEffect(() => {
    ensureStudioFontsLoaded()
      .then(() => continueRender(fontHandle))
      .catch((err) => cancelRender(err));
  }, [fontHandle, continueRender, cancelRender]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#ECEAE3' }}>
      {/* Mastered -14.00 LUFS audio mix (cleaned Bengali VO + ducked music + synced SFX) */}
      <Audio src={staticFile('audio/master_mix.wav')} />

      {/* Scene 1: 0.00s - 5.45s (ChatGPT cobalt wipe -> টাকা ফুরিয়ে যাচ্ছে -> বিশ্বাস করবেন?) */}
      <Sequence from={0} durationInFrames={sec(5.45)} name="Scene1_Hook">
        <Scene1Hook />
      </Sequence>

      {/* Scene 2: 5.40s - 12.55s (পৃথিবীর সবচেয়ে জনপ্রিয় AI -> OpenAI হিমশিম খাচ্ছে) */}
      <Sequence from={sec(5.40)} durationInFrames={sec(7.15)} name="Scene2_OpenAI">
        <Scene2OpenAI />
      </Sequence>

      {/* Scene 3: 12.50s - 18.05s (সেপ্টেম্বর $30B -> এখন $20B-ও তুলতে পারছে না) */}
      <Sequence from={sec(12.50)} durationInFrames={sec(5.55)} name="Scene3_FundingDrop">
        <Scene3FundingDrop />
      </Sequence>

      {/* Scene 4: 18.00s - 27.35s (সবচেয়ে বড় প্রতিদ্বন্দ্বী Anthropic ট্রেনিং থামিয়ে দিয়েছে) */}
      <Sequence from={sec(18.00)} durationInFrames={sec(9.35)} name="Scene4_AnthropicPause">
        <Scene4AnthropicPause />
      </Sequence>

      {/* Scene 5: 27.30s - 30.88s (Split Screen: টাকার টানাপোড়েন vs নিজের হাতে ব্রেক) */}
      <Sequence from={sec(27.30)} durationInFrames={sec(3.58)} name="Scene5_SplitContrast">
        <Scene5SplitContrast />
      </Sequence>

      {/* Scene 6: 30.85s - 39.90s (পানির মতো পরিষ্কার -> কী ঘটেছে, কেন ঘটেছে, লাভ/ক্ষতি + 3D Target) */}
      <Sequence from={sec(30.85)} durationInFrames={sec(9.05)} name="Scene6_PayoffFinale">
        <Scene6PayoffFinale />
      </Sequence>
    </AbsoluteFill>
  );
};
