import React from "react";

export type StatusVariant = "success" | "warning" | "danger" | "info" | "neutral" | "primary";

export interface StatusBadgeProps {
  variant?: StatusVariant;
  children: React.ReactNode;
  dot?: boolean;
  className?: string;
}

const statusStyles: Record<StatusVariant, { bg: string; text: string; dotColor: string; border: string }> = {
  success: {
    bg: "rgba(1, 194, 242, 0.12)",
    text: "var(--ui-success)",
    dotColor: "var(--ui-success)",
    border: "rgba(1, 194, 242, 0.25)",
  },
  warning: {
    bg: "rgba(244, 164, 17, 0.12)",
    text: "var(--ui-warning)",
    dotColor: "var(--ui-warning)",
    border: "rgba(244, 164, 17, 0.25)",
  },
  danger: {
    bg: "rgba(247, 27, 98, 0.12)",
    text: "var(--ui-danger)",
    dotColor: "var(--ui-danger)",
    border: "rgba(247, 27, 98, 0.25)",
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

