// src/shared/components/feedback/ConfirmModal.tsx
//
// Modal genérico de confirmación para cualquier acción destructiva / afirmativa.
// Características:
//   · 6 variantes: danger | warning | success | info | primary | default
//   · Cada variante define: icono, color de acento, color del botón principal, fondo del encabezado
//   · Fondo difuminado + animación de aparición / escala
//   · Encabezado: icono de variante + título + descripción opcional + botón de cerrar
//   · Cuerpo: acepta cualquier ReactNode (texto, listas, JSX personalizado)
//   · Pie: botón de cancelar + botón de acción principal con estado de carga / deshabilitado
//   · ESC, clic fuera, teclado y focus-trap manejados por Ant Design Modal
//   · Sin conocimiento del estado del formulario: eso pertenece a FormModal
//
// Mapeo variante → color (alineado con index.css + REGLACOLORES.md)
//   danger   → pink-500   — Eliminar, desactivar, inactivar, errores críticos
//   warning  → yellow-500 — Alertas, advertencias, acciones preventivas
//   success  → cyan-500   — Activar, restaurar, confirmaciones positivas
//   info     → blue-500   — Información, enviar, confirmar envío, ver
//   primary  → blue-500   — Igual que info (CTA / afirmación por defecto)
//   default  → purple-500 — Aprobaciones, validaciones, confirmaciones generales
//
// Ejemplo de uso (dentro de un componente de la funcionalidad):
//   <ConfirmModal
//     open={isDeleteOpen}
//     variant="danger"
//     title="Eliminar usuario"
//     description="¿Estás seguro? Esta acción no se puede deshacer."
//     onClose={handleClose}
//     onConfirm={handleDelete}
//     isLoading={mutation.isPending}
//     confirmLabel="Sí, eliminar"
//   >
//     <p>El usuario <strong>{user.name}</strong> será eliminado permanentemente.</p>
//   </ConfirmModal>

import { memo, useCallback } from "react";
import { Modal } from "antd";
import {
  Trash2,
  TriangleAlert,
  CircleCheck,
  Info,
  ShieldCheck,
  HelpCircle,
  X,
} from "lucide-react";
import type { ReactNode, KeyboardEvent } from "react";

// ─── Sistema de variantes ────────────────────────────────────────────────────
/**
 * Variantes disponibles del modal.
 * Agregar nuevos casos de uso aquí antes que crear un nuevo componente de modal.
 */
export type ConfirmModalVariant =
  | "danger" // Delete, Deactivate, Inactivate → pink
  | "warning" // Alerts, Warnings, Preventive   → yellow
  | "success" // Activate, Restore, Positive     → cyan
  | "info" // Send, View, Informational       → blue
  | "primary" // Default CTA                     → blue
  | "default"; // Approvals, Validations          → purple

interface VariantConfig {
  /** Cadena de variable CSS para el color de acento principal */
  accentColor: string;
  /** Cadena de variable CSS para el fondo con 20 % de alfa */
  accentBg: string;
  /** Componente de icono renderizado dentro del espacio del icono en el encabezado */
  Icon: React.FC<{ size?: number; color?: string }>;
  /** Rol aria para lectores de pantalla */
  role: "alertdialog" | "dialog";
}

const VARIANT_CONFIG: Record<ConfirmModalVariant, VariantConfig> = {
  danger: {
    accentColor: "var(--color-pink-500)",
    accentBg: "var(--color-pink-20)",
    Icon: Trash2,
    role: "alertdialog",
  },
  warning: {
    accentColor: "var(--color-yellow-500)",
    accentBg: "rgba(244, 164, 17, 0.15)",
    Icon: TriangleAlert,
    role: "alertdialog",
  },
  success: {
    accentColor: "var(--color-cyan-500)",
    accentBg: "var(--color-cyan-20)",
    Icon: CircleCheck,
    role: "dialog",
  },
  info: {
    accentColor: "var(--color-blue-500)",
    accentBg: "var(--color-blue-20)",
    Icon: Info,
    role: "dialog",
  },
  primary: {
    accentColor: "var(--color-blue-500)",
    accentBg: "var(--color-blue-20)",
    Icon: ShieldCheck,
    role: "dialog",
  },
  default: {
    accentColor: "var(--color-purple-500)",
    accentBg: "rgba(139, 125, 180, 0.15)",
    Icon: HelpCircle,
    role: "dialog",
  },
};

// ─── Tipos ────────────────────────────────────────────────────────────────────

export interface ConfirmModalProps {
  /** Controla la visibilidad del modal */
  open: boolean;

  /**
   * Variante visual que define el icono, el color de acento y el estilo del botón.
   * Su valor por defecto es "default".
   */
  variant?: ConfirmModalVariant;

  /** Título del modal: siempre requerido por accesibilidad */
  title: string;

  /** Descripción opcional renderizada debajo del título dentro del encabezado */
  description?: string;

  /**
   * Contenido opcional del cuerpo debajo del encabezado.
   * Acepta texto, listas, JSX, información extra: cualquier cosa que necesite el llamador.
   * Cuando se omite, solo se muestra la sección del encabezado.
   */
  children?: ReactNode;

  /** Se llama cuando el modal se cierra (botón X, ESC o botón cancelar) */
  onClose: () => void;

  /** Se llama cuando se pulsa el botón de acción principal */
  onConfirm: () => void;

  /** Muestra un spinner en el botón de confirmar y deshabilita ambos botones */
  isLoading?: boolean;

  /** Deshabilita el botón de confirmar sin estado de carga */
  isDisabled?: boolean;

  /** Etiqueta para el botón de confirmar / acción principal. Su valor por defecto es "Confirmar" */
  confirmLabel?: string;

  /** Etiqueta para el botón de cancelar. Su valor por defecto es "Cancelar" */
  cancelLabel?: string;

  /**
   * Ancho del modal en píxeles.
   * Su valor por defecto es 420: compacto para diálogos de confirmación.
   */
  width?: number;

  /**
   * Cuando es true, el usuario no puede cerrar el modal haciendo clic en el fondo.
   * Su valor por defecto es false.
   */
  maskClosable?: boolean;

  /**
   * Id único reenviado al elemento raíz del modal.
   * Requerido cuando puede haber varios modales en la misma página.
   */
  id?: string;
}

// ─── Componente ───────────────────────────────────────────────────────────────

/**
 * ConfirmModal
 * Modales como eliminar y editar
 *
 * La única estructura de modal para cada confirmación, aprobación o acción destructiva.
 * La prop variant controla todas las diferencias visuales: nunca uses booleanos para variantes.
 *
 * NO agregues campos de formulario aquí: eso pertenece a FormModal.
 */
export const ConfirmModal = memo(function ConfirmModal({
  open,
  variant = "default",
  title,
  description,
  children,
  onClose,
  onConfirm,
  isLoading = false,
  isDisabled = false,
  confirmLabel = "Confirmar",
  cancelLabel = "Cancelar",
  width = 420,
  maskClosable = true,
  id,
}: ConfirmModalProps) {
  // ── Configuración de variante ──────────────────────────────────────────────

  const { accentColor, accentBg, Icon, role } = VARIANT_CONFIG[variant];

  // ── Manejadores ────────────────────────────────────────────────────────────

  const handleClose = useCallback(() => {
    if (isLoading) return;
    onClose();
  }, [isLoading, onClose]);

  const handleConfirm = useCallback(() => {
    if (isLoading || isDisabled) return;
    onConfirm();
  }, [isLoading, isDisabled, onConfirm]);

  const handleCancelKeyDown = useCallback(
    (e: KeyboardEvent<HTMLButtonElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleClose();
      }
    },
    [handleClose],
  );

  const handleConfirmKeyDown = useCallback(
    (e: KeyboardEvent<HTMLButtonElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleConfirm();
      }
    },
    [handleConfirm],
  );

  // ── Renderizado ────────────────────────────────────────────────────────────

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
      // Reenvía los atributos de accesibilidad al elemento raíz del modal a través del DOM
    >
      {/*
        Envolvemos todo en un div con role/aria para que los atributos
        estén en la estructura visible del diálogo (el nodo content de Ant Design).
      */}
      <div
        id={id}
        role={role}
        aria-modal="true"
        aria-labelledby={id ? `${id}-title` : undefined}
        aria-describedby={
          (description || children) && id ? `${id}-desc` : undefined
        }
        className="flex flex-col max-h-[85vh]"       
      >
        {/* ── Encabezado ──────────────────────────────────────────────────── */}
        <header
          className="flex items-start gap-3 sm:gap-4 px-4 sm:px-6 pt-5 sm:pt-6 pb-4 sm:pb-5 relative flex-shrink-0"
          style={{ borderBottom: "1px solid var(--color-border-light)" }}
        >
          {/* Icono de la variante */}
          <div
            className="flex-shrink-0 flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-lg"
            style={{ background: accentBg }}
            aria-hidden="true"
          >
            <Icon size={18} color={accentColor} />
          </div>

          {/* Título + descripción */}
          <div className="flex flex-col gap-1 flex-1 min-w-0 pt-0.5">
            <h2
              id={id ? `${id}-title` : undefined}
              className="text-sm sm:text-base font-semibold leading-tight m-0"
              style={{ color: "var(--color-text-primary)" }}
            >
              {title}
            </h2>

            {description && (
              <p
                id={!children && id ? `${id}-desc` : undefined}
                className="text-xs sm:text-sm leading-snug m-0"
                style={{ color: "var(--color-text-secondary)" }}
              >
                {description}
              </p>
            )}
          </div>

          {/* Botón de cerrar (X) */}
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
                "--tw-ring-color": accentColor,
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

        {/* ── Cuerpo (opcional) ───────────────────────────────────────────── */}
        {children && (
          <div
            id={id ? `${id}-desc` : undefined}
            className="px-4 sm:px-6 py-4 sm:py-5 text-xs sm:text-sm leading-relaxed overflow-y-auto flex-1"
            style={{ color: "var(--color-text-secondary)" }}
          >
            {children}
          </div>
        )}

        {/* ── Pie ─────────────────────────────────────────────────────────── */}
        <footer
          className="flex items-center justify-end gap-2.5 sm:gap-3 px-4 sm:px-6 pt-3.5 pb-4 sm:pb-5 flex-shrink-0"
          style={{
            borderTop: children
              ? "1px solid var(--color-border-light)"
              : "none",
            paddingTop: children ? undefined : "0.75rem",
          }}
        >
          {/* Botón de cancelar */}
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

          {/* Botón principal / de confirmación */}
          <button
            type="button"
            onClick={handleConfirm}
            onKeyDown={handleConfirmKeyDown}
            disabled={isLoading || isDisabled}
            aria-label={isLoading ? "Procesando…" : confirmLabel}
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
                background: accentColor,
                color: "var(--color-white)",
                border: "1px solid transparent",
                "--tw-ring-color": accentColor,
              } as React.CSSProperties
            }
            onMouseEnter={(e) => {
              if (!isLoading && !isDisabled) {
                (e.currentTarget as HTMLButtonElement).style.opacity = "0.88";
                (e.currentTarget as HTMLButtonElement).style.transform =
                  "translateY(-1px)";
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                  `0 4px 12px ${accentBg}`;
              }
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.opacity = "1";
              (e.currentTarget as HTMLButtonElement).style.transform = "none";
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
            }}
          >
            {/* Indicador de carga */}
            {isLoading && (
              <span
                className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin"
                aria-hidden="true"
              />
            )}
            {isLoading ? "Procesando…" : confirmLabel}
          </button>
        </footer>
      </div>
    </Modal>
  );
});
