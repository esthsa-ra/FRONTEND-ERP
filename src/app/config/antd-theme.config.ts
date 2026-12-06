//src/app/config/antd-theme.config.ts
//funcion: DEFINIR EL TEMA DE ANT DESIGN SEGUN LAS PREFERENCIAS DEL USUARIO
import type { ThemeConfig } from "antd";

import type {
  AccentColor,
  FontSize,
  RadiusAxis,
  UIPreferences,
} from "@/shared/types/ui.types";

const colors = {
  accent: {
    blue: "#1366F5",
    red: "#F71B62",
    green: "#16A34A",
  } satisfies Record<AccentColor, string>,
  secondary: {
    blue: "#01C2F2",
    red: "#FF8A00",
    green: "#A3E635",
  } satisfies Record<AccentColor, string>,
  danger: "#F71B62",
  success: "#01C2F2",
  warning: "#F4A411",
  confirmation: "#8B7DB4",
  info: "#01C2F2",
  light: {
    background: "#F4FAFE",
    surface: "#FFFFFF",
    muted: "#F1F5F9",
    text: "rgba(0, 0, 0, 0.80)",
    textSecondary: "rgba(0, 0, 0, 0.60)",
    border: "rgba(0, 0, 0, 0.10)",
    borderSecondary: "rgba(0, 0, 0, 0.20)",
  },
  dark: {
    background: "#0A0C10",
    surface: "#000000",
    muted: "#11151C",
    text: "rgba(255, 255, 255, 0.80)",
    textSecondary: "rgba(255, 255, 255, 0.60)",
    border: "rgba(255, 255, 255, 0.10)",
    borderSecondary: "rgba(255, 255, 255, 0.20)",
  },
} as const;

function getCssColor(name: string, fallback: string): string {
  if (typeof document === "undefined") {
    return fallback;
  }

  return (
    getComputedStyle(document.documentElement)
      .getPropertyValue(name)
      .trim() || fallback
  );
}

const fontScale = {
  small: 15 / 16,
  normal: 1,
  large: 17 / 16,
} satisfies Record<FontSize, number>;

const radiusScale = {
  rounded: { small: 8, medium: 12, large: 16 },
  "semi-rounded": { small: 4, medium: 6, large: 8 },
  square: { small: 0, medium: 0, large: 0 },
} satisfies Record<RadiusAxis, { small: number; medium: number; large: number }>;

export function buildAntTheme(preferences: UIPreferences): ThemeConfig {
  const palette =
    preferences.theme === "dark" ? colors.dark : colors.light;
  const scale = fontScale[preferences.fontSize];
  const radius = radiusScale[preferences.radius];
  const primary = getCssColor(
    "--ui-primary",
    colors.accent[preferences.accent],
  );
  const secondary = getCssColor(
    "--ui-secondary",
    colors.secondary[preferences.accent],
  );
  const borderColor =
    preferences.border === "none"
      ? "transparent"
      : preferences.border === "strong"
        ? palette.borderSecondary
        : palette.border;

  return {
    token: {
      colorPrimary: primary,
      colorInfo: secondary,
      colorSuccess: colors.success,
      colorWarning: colors.warning,
      colorError: colors.danger,
      colorBgBase: palette.background,
      colorBgLayout: palette.background,
      colorBgContainer: palette.surface,
      colorBgElevated: palette.surface,
      colorBgTextHover: palette.muted,
      colorText: palette.text,
      colorTextSecondary: palette.textSecondary,
      colorBorder: borderColor,
      colorBorderSecondary: palette.borderSecondary,

      fontSize: 14 * scale,
      fontSizeSM: 12 * scale,
      fontSizeLG: 16 * scale,
      fontSizeHeading1: 24 * scale,
      fontSizeHeading2: 20 * scale,
      fontSizeHeading3: 18 * scale,
      fontSizeHeading4: 16 * scale,
      fontSizeHeading5: 14 * scale,
      lineHeight: 1.5,

      controlHeight: 32 * scale,
      controlHeightSM: 28 * scale,
      controlHeightLG: 40 * scale,

      padding: 12 * scale,
      paddingSM: 8 * scale,
      paddingLG: 16 * scale,
      paddingXS: 4 * scale,
      margin: 12 * scale,
      marginSM: 8 * scale,
      marginLG: 16 * scale,
      marginXS: 4 * scale,

      borderRadius: radius.medium,
      borderRadiusSM: radius.small,
      borderRadiusLG: radius.large,
    },
  };
}
