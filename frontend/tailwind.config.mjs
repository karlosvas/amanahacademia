const themeColor = (name) =>
  `color-mix(in srgb, var(--color-${name}) calc(<alpha-value> * 100%), transparent)`;

export const content = ["./src/**/*.{astro,js,ts,jsx,tsx}"];
export const safelist = [
  "bg-salmon",
  "bg-black",
  "bg-lightSalmon",
  "text-salmon",
  "border-salmon",
];
export const darkMode = "class";
export const theme = {
  screens: {
    sm: "640px",
    md: "768px",
    nav: "920px",
    lg: "1024px",
    xl: "1280px",
    "2xl": "1536px",
  },
  colors: {
    transparent: "transparent",
    current: "currentColor",
    inherit: "inherit",
    background: themeColor("background"),
    red: themeColor("red"),
    lightRed: themeColor("light-red"),
    salmon: themeColor("salmon"),
    lightSalmon: themeColor("light-salmon"),
    lightBrown: themeColor("light-brown"),
    brown: themeColor("brown"),
    smoothBrown: themeColor("smooth-brown"),
    white: themeColor("white"),
    black: themeColor("black"),
    card: themeColor("card"),
    muted: themeColor("muted"),
    onBrown: themeColor("on-brown"),
    star: themeColor("star"),
    success: themeColor("success"),
    successSoft: themeColor("success-soft"),
    warning: themeColor("warning"),
    warningSoft: themeColor("warning-soft"),
    error: themeColor("error"),
    errorSoft: themeColor("error-soft"),
    info: themeColor("info"),
    infoSoft: themeColor("info-soft"),
    heroOverlay: themeColor("hero-overlay"),
    glow: themeColor("glow"),
    backdrop: themeColor("backdrop"),
    terminalBg: themeColor("terminal-bg"),
    terminalSurface: themeColor("terminal-surface"),
    terminalText: themeColor("terminal-text"),
    terminalGreen: themeColor("terminal-green"),
    terminalGreenSoft: themeColor("terminal-green-soft"),
  },
  extend: {
    borderColor: {
      DEFAULT: "color-mix(in srgb, var(--color-light-brown) 40%, transparent)",
    },
    ringColor: {
      DEFAULT: "var(--color-salmon)",
    },
    ringOffsetColor: {
      DEFAULT: "var(--color-background)",
    },
    fontFamily: {
      sans: [
        '"Inter Variable"',
        '"Noto Sans Arabic Variable"',
        "system-ui",
        "sans-serif",
      ],
      display: [
        '"Fraunces Variable"',
        '"Noto Sans Arabic Variable"',
        "Georgia",
        "serif",
      ],
    },
  },
};
export const plugins = [];
