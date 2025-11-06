import { Platform } from 'react-native';

const black = '#000000';
const white = '#ffffff';

// Theme colors
const blue = '#04b7dfff';
const red = '#db4b24ff';
const yellow = '#ffda09ff';
const green = '#68cf58ff';
const cream = '#f6ecb5ff';

export const Colors = {
  light: {
    text: black,
    background: white,
    tint: blue,
    icon: black,
    tabIconDefault: black,
    tabIconSelected: blue,
    palette: {
      blue,
      red,
      yellow,
      green,
      black,
      white,
      cream
    },
  },
  dark: {
    text: white,
    background: black,
    tint: blue,
    icon: white,
    tabIconDefault: white,
    tabIconSelected: blue,
    palette: {
      blue,
      red,
      yellow,
      green,
      black,
      white,
      cream
    },
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
