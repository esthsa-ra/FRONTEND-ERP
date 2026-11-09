// src/shared/components/feedback/FormModal.tsx
//
// Generic modal container for every CREATE / EDIT form in the application.
// Features:
//   · Blurred backdrop + fade-in / scale-up animation
//   · Consistent header: title + optional subtitle + close button
//   · Body: accepts any ReactNode (form content injected by the caller)
//   · Footer: cancel button + primary action button with loading / disabled state
//   · Width & responsive support
//   · ESC, click-outside, keyboard, focus-trap handled by Ant Design Modal
//   · Zero knowledge of delete / danger / variants — that belongs to ConfirmModal
//
// Usage example (inside a feature component):
//   <FormModal
//     open={isOpen}
//     title="Crear Usuario"
//     subtitle="Completa la información del nuevo usuario"
//     onClose={handleClose}
//     onSubmit={handleSubmit}
//     isLoading={mutation.isPending}
//     submitLabel="Guardar"
//   >
//     <UserForm control={control} errors={errors} />
//   </FormModal>

import { memo, useCallback } from "react";
import { Modal } from "antd";
import { X } from "lucide-react";
import type { ReactNode, KeyboardEvent } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

export interface FormModalProps {
  /** Controls modal visibility */
  open: boolean;

  /** Modal title — always required for accessibility */
  title: string;

  /** Optional subtitle rendered below the title */
  subtitle?: string;

  /** Form body content — never hardcode forms inside this component */
  children: ReactNode;

  /** Called when the user closes the modal (X button, ESC, or click-outside) */
  onClose: () => void;

  /**
   * Called when the primary action button is clicked.
   * If omitted the primary button is hidden (read-only mode).
   */
  onSubmit?: () => void;

  /** Shows a spinner on the primary button and disables both buttons */
  isLoading?: boolean;

  /** Disables the primary button without loading state */
  isDisabled?: boolean;

  /** Label for the primary action button. Defaults to "Guardar" */
  submitLabel?: string;

  /** Label for the cancel button. Defaults to "Cancelar" */
  cancelLabel?: string;

  /**
   * Modal width in pixels.
   * Defaults to 560 — enough for most form layouts.
   */
  width?: number;

  /**
   * When true the user cannot close the modal by clicking the backdrop.
   * Useful for multi-step or payment-critical forms.
   * Defaults to false.
   */
  maskClosable?: boolean;

  /**
   * Unique id forwarded to the modal's root element.
   * Required when multiple modals can be on the same page.
   */
  id?: string;
}

// ─── Component ───────────────────────────────────────────────────────────────

/**
 * FormModal
 *
 * The single modal shell for every form in the application.
 * Features are configured through props; the body is always injected via children.
 *
 * DO NOT add variant/danger/icon logic here — those belong in ConfirmModal.
 */
export const FormModal = memo(function FormModal({
  open,
  title,
  subtitle,
  children,
  onClose,
  onSubmit,
  isLoading = false,
  isDisabled = false,
  submitLabel = "Guardar",
  cancelLabel = "Cancelar",
  width = 560,
  maskClosable = true,
  id,
}: FormModalProps) {
  // ── Handlers ──────────────────────────────────────────────────────────────

  const handleClose = useCallback(() => {
    if (isLoading) return;
    onClose();
  }, [isLoading, onClose]);

  const handleSubmit = useCallback(() => {
    if (isLoading || isDisabled) return;
    onSubmit?.();
  }, [isLoading, isDisabled, onSubmit]);

  // Allow triggering cancel via keyboard on the cancel button
  const handleCancelKeyDown = useCallback(
    (e: KeyboardEvent<HTMLButtonElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleClose();
      }
    },
    [handleClose]
  );

  // Allow triggering submit via keyboard on the submit button
  const handleSubmitKeyDown = useCallback(
    (e: KeyboardEvent<HTMLButtonElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleSubmit();
      }
    },
    [handleSubmit]
  );

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <Modal
      open={open}
      onCancel={handleClose}
      footer={null}
      closable={false}
      centered
      width={width}
      style={{ maxWidth: "95vw" }}
      mask={{ blur: true, closable: maskClosable }}
      destroyOnHidden
      styles={{
        mask: {
          WebkitBackdropFilter: "blur(8px)",
          backgroundColor: "rgba(0, 0, 0, 0.55)",
        },

        body: {
          padding: 0,
        },
      }}
      aria-labelledby={id ? `${id}-title` : undefined}
      aria-describedby={subtitle && id ? `${id}-subtitle` : undefined}
      aria-modal="true"
    >
      {/* ── Shell ─────────────────────────────────────────────────────────── */}
      <div className="flex flex-col" style={{ maxHeight: "calc(100dvh - 32px)" }}>
        {/* ── Header ──────────────────────────────────────────────────────── */}
        <header
          className="flex items-start justify-between gap-3 sm:gap-4 px-4 sm:px-6 pt-5 sm:pt-6 pb-4 sm:pb-5 flex-shrink-0"
          style={{ borderBottom: "1px solid var(--color-border-light)" }}
        >
          {/* Title + Subtitle */}
          <div className="flex flex-col gap-1 min-w-0">
            <h2
              id={id ? `${id}-title` : undefined}
              className="text-sm sm:text-base font-semibold leading-tight m-0 truncate"
              style={{ color: "var(--color-text-primary)" }}
            >
              {title}
            </h2>

            {subtitle && (
              <p
                id={id ? `${id}-subtitle` : undefined}
                className="text-xs sm:text-sm leading-snug m-0"
                style={{ color: "var(--color-text-secondary)" }}
              >
                {subtitle}
              </p>
            )}
          </div>

          {/* Close button */}
          <button
            type="button"
            onClick={handleClose}
            disabled={isLoading}
            aria-label="Cerrar modal"
            className="
              flex-shrink-0 flex items-center justify-center
              w-8 h-8
              transition-colors duration-150
              focus-visible:outline-none focus-visible:ring-2
              disabled:opacity-40 disabled:cursor-not-allowed
            "
            style={
              {
                borderRadius: 0,
                color: "var(--color-text-tertiary)",
                "--tw-ring-color": "var(--color-blue-500)",
              } as React.CSSProperties
            }
            onMouseEnter={(e) => {
              if (!isLoading) {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  "var(--color-border-light)";
                (e.currentTarget as HTMLButtonElement).style.color =
                  "var(--color-text-primary)";
              }
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "transparent";
              (e.currentTarget as HTMLButtonElement).style.color =
                "var(--color-text-tertiary)";
            }}
          >
            <X size={16} strokeWidth={2} aria-hidden="true" />
          </button>
        </header>

        {/* ── Body ────────────────────────────────────────────────────────── */}
        <div
          className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 sm:py-5"
          style={{ color: "var(--color-text-primary)" }}
        >
          {children}
        </div>

        {/* ── Footer ──────────────────────────────────────────────────────── */}
        <footer
          className="flex items-center justify-end gap-2.5 sm:gap-3 px-4 sm:px-6 pt-3.5 pb-4 sm:pb-5 flex-shrink-0"
          style={{ borderTop: "1px solid var(--color-border-light)" }}
        >
          {/* Cancel button */}
          <button
            type="button"
            onClick={handleClose}
            onKeyDown={handleCancelKeyDown}
            disabled={isLoading}
            aria-label={cancelLabel}
            className="
              inline-flex items-center justify-center gap-2
              px-4 min-h-[44px] text-xs sm:text-sm font-medium
              transition-all duration-150
              focus-visible:outline-none focus-visible:ring-2
              disabled:opacity-40 disabled:cursor-not-allowed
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
              if (!isLoading) {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "var(--color-gray-20)";
                (e.currentTarget as HTMLButtonElement).style.borderColor =
                  "var(--color-gray-500)";
                (e.currentTarget as HTMLButtonElement).style.color =
                  "var(--color-text-primary)";
              }
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background =
                "transparent";
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "var(--color-border-light)";
              (e.currentTarget as HTMLButtonElement).style.color =
                "var(--color-text-secondary)";
            }}
          >
            {cancelLabel}
          </button>

          {/* Primary / Submit button — hidden when onSubmit is not provided (read-only) */}
          {onSubmit && (
            <button
              type="button"
              onClick={handleSubmit}
              onKeyDown={handleSubmitKeyDown}
              disabled={isLoading || isDisabled}
              aria-label={isLoading ? "Procesando…" : submitLabel}
              aria-busy={isLoading}
              className="
                inline-flex items-center justify-center gap-2
                px-5 min-h-[44px] text-xs sm:text-sm font-semibold
                transition-all duration-150
                focus-visible:outline-none focus-visible:ring-2
                disabled:opacity-50 disabled:cursor-not-allowed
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
                if (!isLoading && !isDisabled) {
                  (e.currentTarget as HTMLButtonElement).style.opacity = "0.88";
                  (e.currentTarget as HTMLButtonElement).style.transform =
                    "translateY(-1px)";
                  (e.currentTarget as HTMLButtonElement).style.boxShadow =
                    "0 4px 12px var(--color-blue-20)";
                }
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.opacity = "1";
                (e.currentTarget as HTMLButtonElement).style.transform = "none";
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
              }}
            >
              {/* Loading spinner (Tailwind animate-spin) */}
              {isLoading && (
                <span
                  className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin"
                  aria-hidden="true"
                />
              )}
              {isLoading ? "Procesando…" : submitLabel}
            </button>
          )}
        </footer>
      </div>
    </Modal>
  );
});
