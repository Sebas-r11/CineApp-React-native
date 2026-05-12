import { Platform } from "react-native";

const tintColorLight = "#E50914";
const tintColorDark = "#E50914";

export const Colors = {
  light: {
    text: "#FFFFFF",
    background: "#0D0D1A",
    tint: tintColorLight,
    icon: "#B3B3B3",
    tabIconDefault: "#555570",
    tabIconSelected: tintColorLight,
    tabBackground: "#111120",
    border: "#2D2D3E",
  },
  dark: {
    text: "#FFFFFF",
    background: "#0D0D1A",
    tint: tintColorDark,
    icon: "#B3B3B3",
    tabIconDefault: "#555570",
    tabIconSelected: tintColorDark,
    tabBackground: "#111120",
    border: "#2D2D3E",
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
