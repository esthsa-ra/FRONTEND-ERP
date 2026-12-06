import React from "react";

export type StatusVariant = "success" | "warning" | "danger" | "info" | "neutral" | "primary";

export interface StatusBadgeProps {
  variant?: StatusVariant;
  children: React.ReactNode;
  dot?: boolean;
  className?: string;
}

/** Deriva un tinte translúcido de un token semántico. */
const tint = (color: string, percent: number) =>
  `color-mix(in srgb, ${color} ${percent}%, transparent)`;

const statusStyles: Record<StatusVariant, { bg: string; text: string; dotColor: string; border: string }> = {
  success: {
    bg: tint("var(--ui-success)", 12),
    text: "var(--ui-success)",
    dotColor: "var(--ui-success)",
    border: tint("var(--ui-success)", 25),
  },
  warning: {
    bg: tint("var(--ui-warning)", 12),
    text: "var(--ui-warning)",
    dotColor: "var(--ui-warning)",
    border: tint("var(--ui-warning)", 25),
  },
  danger: {
    bg: tint("var(--ui-danger)", 12),
    text: "var(--ui-danger)",
    dotColor: "var(--ui-danger)",
    border: tint("var(--ui-danger)", 25),
  },
  info: {
    bg: "var(--ui-primary-soft)",
    text: "var(--ui-primary)",
    dotColor: "var(--ui-primary)",
    border: "var(--ui-border-soft)",
  },
  primary: {
    bg: "var(--ui-primary-soft)",
    text: "var(--ui-primary)",
    dotColor: "var(--ui-primary)",
    border: "var(--ui-primary)",
  },
  neutral: {
    bg: "var(--palette-gray-20)",
    text: "var(--ui-text-secondary)",
    dotColor: "var(--ui-text-tertiary)",
    border: "var(--ui-border-soft)",
  },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  variant = "neutral",
  children,
  dot = false,
  className = "",
}) => {
  const styles = statusStyles[variant];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-semibold rounded-[var(--ui-radius-sm)] border select-none ${className}`}
      style={{
        backgroundColor: styles.bg,
        color: styles.text,
        borderColor: styles.border,
      }}
    >
      {dot && (
        <span
          className="w-1.5 h-1.5 rounded-full"
          style={{ backgroundColor: styles.dotColor }}
        />
      )}
      {children}
    </span>
  );
};