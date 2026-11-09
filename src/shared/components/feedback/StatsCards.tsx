// src/shared/components/feedback/StatsCards.tsx
//
// Reusable stats cards component for KPI display.
// Renders a row of metric cards with icon, count, and description.
// Designed to be reusable across all modules — NOT coupled to any specific feature.
//
// Usage:
//   <StatsCards items={[
//     { icon: <Clock size={20} />, count: 12, label: "Total Horarios", colorKey: "blue" },
//     { icon: <Activity size={20} />, count: 8, label: "Activos", colorKey: "cyan" },
//   ]} />

import { memo } from "react";
import type { ReactNode } from "react";
import type { TagColorKey } from "./Tag";

// ─── Types ─────────────────────────────────────────────────────────────────

export interface StatCardItem {
  /** Lucide icon element */
  icon: ReactNode;

  /** Numeric value to display */
  count: number;

  /** Description label */
  label: string;

  /** Color key from the design system */
  colorKey: TagColorKey;
}

export interface StatsCardsProps {
  /** List of stat items to render */
  items: StatCardItem[];
}

// ─── Color Map ─────────────────────────────────────────────────────────────

const STATS_COLOR_MAP: Record<TagColorKey, { icon: string; bg: string; border: string }> = {
  blue: {
    icon: "var(--color-blue-500)",
    bg: "var(--color-blue-20)",
    border: "var(--color-blue-500)",
  },
  cyan: {
    icon: "var(--color-cyan-500)",
    bg: "var(--color-cyan-20)",
    border: "var(--color-cyan-500)",
  },
  pink: {
    icon: "var(--color-pink-500)",
    bg: "var(--color-pink-20)",
    border: "var(--color-pink-500)",
  },
  yellow: {
    icon: "var(--color-yellow-500)",
    bg: "rgba(244, 164, 17, 0.15)",
    border: "var(--color-yellow-500)",
  },
  purple: {
    icon: "var(--color-purple-500)",
    bg: "rgba(139, 125, 180, 0.15)",
    border: "var(--color-purple-500)",
  },
  gray: {
    icon: "var(--color-gray-500)",
    bg: "var(--color-gray-20)",
    border: "var(--color-gray-500)",
  },
};

// ─── Component ─────────────────────────────────────────────────────────────

export const StatsCards = memo(function StatsCards({ items }: StatsCardsProps) {
  if (items.length === 0) return null;

  return (
    <div
      className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3"
      style={{
        gridTemplateColumns:
          items.length <= 4
            ? undefined
            : undefined,
      }}
    >
      {items.map((item, idx) => {
        const colors = STATS_COLOR_MAP[item.colorKey];

        return (
          <div
            key={idx}
            className="
              flex items-center gap-3 px-3 py-3 rounded-lg
              transition-all duration-200
            "
            style={{
              background: "var(--color-bg-main-2)",
              border: `1px solid var(--color-border-light)`,
              boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = colors.border;
              e.currentTarget.style.boxShadow = `0 4px 12px ${colors.bg}`;
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--color-border-light)";
              e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.06)";
              e.currentTarget.style.transform = "none";
            }}
          >
            {/* Icon container */}
            <div
              className="flex-shrink-0 flex items-center justify-center w-9 h-9 rounded-lg"
              style={{ background: colors.bg }}
            >
              <span style={{ color: colors.icon }}>{item.icon}</span>
            </div>

            {/* Text content */}
            <div className="flex flex-col gap-0.5 min-w-0">
              <span
                className="text-xl font-bold leading-tight"
                style={{ color: "var(--color-text-primary)" }}
              >
                {item.count}
              </span>
              <span
                className="text-xs font-medium truncate"
                style={{ color: "var(--color-text-secondary)" }}
              >
                {item.label}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
});
