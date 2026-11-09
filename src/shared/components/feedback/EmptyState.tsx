// src/shared/components/ui/EmptyState.tsx
//
// Reusable empty state component for tables and lists.
// Supports custom icon, title, description and an optional action button.
// Used across all feature modules when no data is available.

import { memo } from "react";
import { Inbox } from "lucide-react";
import type { ReactNode } from "react";

// ─── Types ─────────────────────────────────────────────────────────────────

export interface EmptyStateProps {
  /** Custom icon to display. Defaults to Inbox */
  icon?: ReactNode;

  /** Main title text */
  title: string;

  /** Description text below the title */
  description?: string;

  /** Optional action button label */
  actionLabel?: string;

  /** Fires when the action button is clicked */
  onAction?: () => void;
}

// ─── Component ─────────────────────────────────────────────────────────────

export const EmptyState = memo(function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 gap-4">
      {/* Icon */}
      <div
        className="flex items-center justify-center w-14 h-14 rounded-lg"
        style={{
          background: "var(--color-blue-20)",
        }}
      >
        {icon ?? (
          <Inbox
            size={26}
            style={{ color: "var(--color-blue-500)" }}
          />
        )}
      </div>

      {/* Title */}
      <h3
        className="text-base font-semibold m-0 text-center"
        style={{ color: "var(--color-text-primary)" }}
      >
        {title}
      </h3>

      {/* Description */}
      {description && (
        <p
          className="text-xs sm:text-sm m-0 text-center max-w-md leading-relaxed"
          style={{ color: "var(--color-text-secondary)" }}
        >
          {description}
        </p>
      )}

      {/* Action */}
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="
            inline-flex items-center justify-center gap-2
            px-5 h-9 mt-2 text-xs sm:text-sm font-semibold
            transition-all duration-150
            focus-visible:outline-none focus-visible:ring-2
          "
          style={
            {
              borderRadius: 0,
              background: "transparent",
              color: "var(--color-text-link)",
              border: "1px solid var(--color-blue-500)",
              "--tw-ring-color": "var(--color-blue-500)",
            } as React.CSSProperties
          }
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--color-blue-20)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
          }}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
});
