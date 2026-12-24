export const COLORS = {
  bgBright: '#F7F6F2',
  bgCream: '#ECEAE3',
  bgCoolCream: '#E5E4DE',
  gridLine: 'rgba(130, 126, 116, 0.22)',
  gridLineLight: 'rgba(150, 146, 138, 0.14)',
  ink: '#121212',
  inkSoft: '#3A3936',
  inkMuted: '#8B8983',
  cobalt: '#1B16A8',
  cobaltLight: '#3632C8',
  amber: '#F59E1B',
  amberDeep: '#E07A0E',
  crimson: '#C62828',
  crimsonBright: '#DC3522',
  emerald: '#15803D',
  emeraldSoft: '#DCFCE7',
  crimsonSoft: '#FEE2E2',
  purpleLight: '#C954EE',
  purpleDark: '#7316A8',
  limeLight: '#CCF249',
  limeMid: '#98D424',
  limeDark: '#5A8D0E',
  steelBlue: '#3A668C',
  teal: '#2DA0A8',
  indigo: '#4A4EE8',
  magenta: '#D44A9B',
  claudeTerra: '#D97757',
  openaiGreen: '#10A37F',
  white: '#FFFFFF',
  arcGrey: 'rgba(162, 159, 152, 0.26)',
};

export const FONTS = {
  sansBn: '"Noto Sans Bengali", "Hind Siliguri", "Inter", sans-serif',
  serifItalicBn: '"Tiro Bangla", "Playfair Display", Georgia, serif',
  latinSans: '"Inter", "Hind Siliguri", sans-serif',
  latinSerifItalic: '"Playfair Display", "Tiro Bangla", Georgia, serif',
};

export const FPS = 60;
export const sec = (s: number) => Math.round(s * FPS);
