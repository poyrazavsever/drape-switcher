import { ThemesConfig } from "../packages/theme-switcher/src";

/**
 * Theme configurations for the landing page
 * These are the example themes that showcase the library
 */
export const themes: ThemesConfig = {
  light: {
    name: "light",
    type: "light",
    colors: {
      background: "#ffffff",
      foreground: "#0b3025",
      primary: {
        DEFAULT: "#087548",
        foreground: "#ffffff",
        50: "#f0fcf4",
        100: "#e1f8e9",
        200: "#b9efc9",
        300: "#8df1af",
        400: "#4bdd90",
        500: "#087548",
        600: "#066942",
        700: "#055331",
        800: "#0b4029",
        900: "#0b3025",
        950: "#09281c",
      },
      secondary: {
        DEFAULT: "#53685f",
        foreground: "#ffffff",
      },
      accent: {
        DEFAULT: "#148156",
        foreground: "#ffffff",
      },
      surface: {
        50: "#f8fafc",
        100: "#f1f5f9",
        200: "#e2e8f0",
        300: "#cbd5e1",
      },
    },
  },
  dark: {
    name: "dark",
    type: "dark",
    colors: {
      background: "#0d1914",
      foreground: "#f8fafc",
      primary: {
        DEFAULT: "#4bdd90",
        foreground: "#0b3025",
        50: "#09281c",
        100: "#0b3025",
        200: "#0b4029",
        300: "#055331",
        400: "#066942",
        500: "#087548",
        600: "#4bdd90",
        700: "#8df1af",
        800: "#b9efc9",
        900: "#e1f8e9",
        950: "#f0fcf4",
      },
      secondary: {
        DEFAULT: "#94a3b8",
        foreground: "#0b3025",
      },
      accent: {
        DEFAULT: "#8df1af",
        foreground: "#0b3025",
      },
      surface: {
        50: "#0b3025",
        100: "#1e293b",
        200: "#334155",
        300: "#475569",
      },
    },
  },
  ocean: {
    name: "ocean",
    type: "dark",
    colors: {
      background: "#0b192b",
      foreground: "#e1f1ff",
      primary: {
        DEFAULT: "#89cafe",
        foreground: "#0b192b",
        50: "#0b192b",
        100: "#12243b",
        200: "#1a3351",
        300: "#26496d",
        400: "#406990",
        500: "#89cafe",
        600: "#b0d6f5",
        700: "#cce8ff",
        800: "#e1f1ff",
        900: "#f1f8ff",
        950: "#f1f8ff",
      },
      secondary: {
        DEFAULT: "#b0d6f5",
        foreground: "#0b192b",
      },
      accent: {
        DEFAULT: "#a2e3de",
        foreground: "#0d243c",
      },
      surface: {
        50: "#12243b",
        100: "#1a3351",
        200: "#26496d",
        300: "#406990",
      },
    },
  },
};
