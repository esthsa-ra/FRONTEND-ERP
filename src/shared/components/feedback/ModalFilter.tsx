// src/shared/components/feedback/ModalFilter.tsx
//
// Slide-in filter panel (right to left) using Ant Design Drawer.
// Renders a list of filter selectors injected via children.
// Footer: "Apply" (primary) + "Reset" (secondary) buttons.
//
// NOTE: Architecture.md does not restrict Drawer usage; it is the correct
// Ant Design primitive for a slide-from-right panel.

import { memo, useCallback } from "react";
import { Drawer } from "antd";
import { X, Plus, RotateCcw } from "lucide-react";
import type { ReactNode } from "react";

// ─── Types ─────────────────────────────────────────────────────────────────

export interface ModalFilterProps {
  /** Controls drawer visibility */
  open: boolean;

  /** Fires when the drawer should close */
  onClose: () => void;

  /** Fires when the user clicks "Apply" */
  onApply: () => void;

  /** Fires when the user clicks "Reset" */
  onReset: () => void;

  /** Drawer title. Defaults to "Filtros" */
  title?: string;

  /** Filter controls injected by the parent module */
  children: ReactNode;

  /** Width of the drawer in px. Defaults to 340 */
  width?: number;

  /** Disables Apply button (e.g. when nothing changed) */
  applyDisabled?: boolean;
}

// ─── Component ─────────────────────────────────────────────────────────────

export const ModalFilter = memo(function ModalFilter({
  open,
  onClose,
  onApply,
  onReset,
  title = "Filtros",
  children,
  width = 340,
  applyDisabled = false,
}: ModalFilterProps) {
  const handleApply = useCallback(() => {
    onApply();
    onClose();
  }, [onApply, onClose]);

  return (
    <Drawer
      open={open}
      onClose={onClose}
      placement="right"
      width={typeof window !== "undefined" && window.innerWidth < 360 ? "100vw" : width}
      closable={false}
      destroyOnHidden
      styles={{
        header: { display: "none" },
        body: {
          padding: 0,
          display: "flex",
          flexDirection: "column",
          background: "var(--color-bg-main-2)",
          height: "100%",
        },
        wrapper: {
          maxWidth: "100vw",
        },
        mask: {
          backdropFilter: "blur(4px)",
          WebkitBackdropFilter: "blur(4px)",
          backgroundColor: "rgba(0, 0, 0, 0.35)",
        },
      }}
    >
      {/* ── Header ────────────────────────────────────────────────────── */}
      <div
        className="flex items-center justify-between px-4 sm:px-5 py-3.5 sm:py-4"
        style={{ borderBottom: "1px solid var(--color-border-light)" }}
      >
        <h2
          className="text-sm sm:text-base font-semibold m-0"
          style={{ color: "var(--color-text-primary)" }}
        >
          {title}
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close filters"
          className="
            flex items-center justify-center w-8 h-8
            transition-colors duration-150
            focus-visible:outline-none focus-visible:ring-2
          "
          style={
            {
              borderRadius: 0,
              color: "var(--color-text-tertiary)",
              "--tw-ring-color": "var(--color-gray-500)",
            } as React.CSSProperties
          }
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor =
              "var(--color-text-quaternary)";
            e.currentTarget.style.color = "var(--color-text-primary)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "transparent";
            e.currentTarget.style.color = "var(--color-text-tertiary)";
          }}
        >
          <X size={18} />
        </button>
      </div>

      {/* ── Body ──────────────────────────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-4">
        <div className="flex flex-col gap-4">{children}</div>
      </div>

      {/* ── Footer ────────────────────────────────────────────────────── */}
      <div
        className="flex items-center justify-end gap-2.5 sm:gap-3 px-4 sm:px-5 py-3.5 sm:py-4"
        style={{ borderTop: "1px solid var(--color-border-light)" }}
      >
        {/* Reset */}
        <button
          type="button"
          onClick={onReset}
          className="
            inline-flex items-center justify-center gap-2
            px-4 min-h-[44px] text-xs sm:text-sm font-medium
            transition-all duration-150
            focus-visible:outline-none focus-visible:ring-2
          "
          style={
            {
              borderRadius: 0,
              color: "var(--color-text-secondary)",
              border: "1px solid var(--color-border-light)",
              background: "transparent",
              "--tw-ring-color": "var(--color-gray-500)",
            } as React.CSSProperties
          }
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--color-gray-20)";
            e.currentTarget.style.borderColor = "var(--color-gray-500)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.borderColor = "var(--color-border-light)";
          }}
        >
          <RotateCcw size={14} />
          Resetear
        </button>

        {/* Apply */}
        <button
          type="button"
          onClick={handleApply}
          disabled={applyDisabled}
          className="
            inline-flex items-center justify-center gap-2
            px-4 min-h-[44px] text-xs sm:text-sm font-semibold
            transition-all duration-150
            focus-visible:outline-none focus-visible:ring-2
            disabled:opacity-40 disabled:cursor-not-allowed
          "
          style={
            {
              borderRadius: 0,
              background: "var(--color-blue-500)",
              color: "var(--color-white)",
              border: "1px solid transparent",
              "--tw-ring-color": "var(--color-blue-500)",
            } as React.CSSProperties
          }
          onMouseEnter={(e) => {
            if (!applyDisabled) {
              e.currentTarget.style.opacity = "0.88";
              e.currentTarget.style.transform = "translateY(-1px)";
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = "1";
            e.currentTarget.style.transform = "none";
          }}
        >
          <Plus size={14} />
          Aplicar
        </button>
      </div>
    </Drawer>
  );
});
