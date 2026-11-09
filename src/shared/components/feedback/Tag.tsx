// src/shared/components/ui/Tag.tsx
//
// Reusable status tag with a closed color palette.
// Used across all modules for status indicators (Active, Inactive, etc.).
//
// Allowed colorKeys:
//   cyan   → Active, Enabled, Download, Retry     (--color-cyan-500 / --color-cyan-20)
//   blue   → Create, Save, View, Send, CTA        (--color-blue-500 / --color-blue-20)
//   pink   → Delete, Deactivate, Error, Critical   (--color-pink-500 / --color-pink-20)
//   yellow → Warning, Attention                    (--color-yellow-500 / rgba yellow)
//   purple → Confirmation, Approval                (--color-purple-500 / rgba purple)
//   gray   → Cancel, Neutral, Disabled             (--color-gray-500 / --color-gray-20)

import { memo } from "react";
import type { ReactNode } from "react";

// ─── Color Key System ──────────────────────────────────────────────────────

export type TagColorKey = "cyan" | "blue" | "pink" | "yellow" | "purple" | "gray";

interface ColorPair {
  text: string;
  bg: string;
  border: string;
}

const COLOR_MAP: Record<TagColorKey, ColorPair> = {
  cyan: {
    text: "var(--color-cyan-500)",
    bg: "var(--color-cyan-20)",
    border: "var(--color-cyan-500)",
  },
  blue: {
    text: "var(--color-blue-500)",
    bg: "var(--color-blue-20)",
    border: "var(--color-blue-500)",
  },
  pink: {
    text: "var(--color-pink-500)",
    bg: "var(--color-pink-20)",
    border: "var(--color-pink-500)",
  },
  yellow: {
    text: "var(--color-yellow-500)",
    bg: "rgba(244, 164, 17, 0.15)",
    border: "var(--color-yellow-500)",
  },
  purple: {
    text: "var(--color-purple-500)",
    bg: "rgba(139, 125, 180, 0.15)",
    border: "var(--color-purple-500)",
  },
  gray: {
    text: "var(--color-gray-500)",
    bg: "var(--color-gray-20)",
    border: "var(--color-gray-500)",
  },
};

// ─── Props ─────────────────────────────────────────────────────────────────

export interface TagProps {
  /** Restricted color key — no arbitrary colors allowed */
  colorKey: TagColorKey;

  /** Tag content (text or icon + text) */
  children: ReactNode;

  /** Optional icon rendered before the text */
  icon?: ReactNode;

  /** Size variant */
  size?: "small" | "default";

  /** Additional CSS class */
  className?: string;
}

// ─── Component ─────────────────────────────────────────────────────────────

export const Tag = memo(function Tag({
  colorKey,
  children,
  icon,
  size = "default",
  className = "",
}: TagProps) {
  const colors = COLOR_MAP[colorKey];
  const isSmall = size === "small";

  return (
    <span
      className={`
        inline-flex items-center gap-1.5 font-medium
        ${isSmall ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-xs"}
        ${className}
      `}
      style={{
        color: colors.text,
        backgroundColor: colors.bg,
        border: `1px solid ${colors.border}`,
        borderRadius: "9999px",
        lineHeight: 1.5,
      }}
    >
      {icon && (
        <span className="flex items-center" style={{ color: colors.text }}>
          {icon}
        </span>
      )}
      {children}
    </span>
  );
});
