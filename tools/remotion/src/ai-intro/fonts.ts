import { loadFont } from '@remotion/fonts';
import { staticFile } from 'remotion';

let fontsLoadedPromise: Promise<void> | null = null;

export const ensureStudioFontsLoaded = (): Promise<void> => {
  if (!fontsLoadedPromise) {
    fontsLoadedPromise = Promise.all([
      loadFont({
        family: 'Hind Siliguri',
        url: staticFile('fonts/HindSiliguri-Regular.ttf'),
        weight: '400',
        style: 'normal',
      }),
      loadFont({
        family: 'Hind Siliguri',
        url: staticFile('fonts/HindSiliguri-SemiBold.ttf'),
        weight: '600',
        style: 'normal',
      }),
      loadFont({
        family: 'Hind Siliguri',
        url: staticFile('fonts/HindSiliguri-Bold.ttf'),
        weight: '700',
        style: 'normal',
      }),
      loadFont({
        family: 'Noto Sans Bengali',
        url: staticFile('fonts/NotoSansBengali-Variable.ttf'),
        weight: '100 900',
        style: 'normal',
      }),
      loadFont({
        family: 'Tiro Bangla',
        url: staticFile('fonts/TiroBangla-Regular.ttf'),
        weight: '400',
        style: 'normal',
      }),
      loadFont({
        family: 'Tiro Bangla',
        url: staticFile('fonts/TiroBangla-Italic.ttf'),
        weight: '400',
        style: 'italic',
      }),
      loadFont({
        family: 'Inter',
        url: staticFile('fonts/Inter-Variable.ttf'),
        weight: '100 900',
        style: 'normal',
      }),
      loadFont({
        family: 'Playfair Display',
        url: staticFile('fonts/PlayfairDisplay-Italic.ttf'),
        weight: '400 900',
        style: 'italic',
      }),
    ]).then(() => undefined);
  }
  return fontsLoadedPromise;
};
