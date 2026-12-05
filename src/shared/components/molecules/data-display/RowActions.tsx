import React, { useState } from "react";
import { Dropdown } from "antd";
import { MoreHorizontal } from "lucide-react";
import { Tooltip } from "@/shared/components/atoms/Tooltip";

export type ActionVariant = "primary" | "danger" | "neutral" | "warning" | "success";

export interface RowActionItem {
  key: string;
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
  variant?: ActionVariant;
  disabled?: boolean;
  tooltip?: string;
}

export interface RowActionsProps {
  /** Lista de acciones disponibles para este registro */
  actions: RowActionItem[];
  /** Cantidad máxima de iconos en línea antes de colapsar a menú (por defecto: 4) */
  maxInline?: number;
  className?: string;
}

export const RowActions: React.FC<RowActionsProps> = ({
  actions,
  maxInline = 4,
  className = "",
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  if (!actions || actions.length === 0) return null;

  // Regla del sistema:
  // Si actions.length <= maxInline (4): mostrar iconos con Tooltip superior.
  // Si actions.length > maxInline: mostrar ÚNICAMENTE el botón de tres puntos (•••).
  const shouldCollapseToMenu = actions.length > maxInline;

  // Estilos de variante para botones en línea
  const getInlineBtnStyles = (variant?: ActionVariant) => {
    switch (variant) {
      case "primary":
        return "text-[var(--ui-primary)] hover:bg-[var(--ui-primary-soft)] hover:border-[var(--ui-primary)]";
      case "danger":
        return "text-[var(--ui-danger)] hover:bg-[var(--palette-red-20)] hover:border-[var(--ui-danger)]";
      case "warning":
        return "text-[var(--ui-warning)] hover:bg-[rgba(244,164,17,0.15)]";
      case "success":
        return "text-[var(--ui-success)] hover:bg-[var(--palette-cyan-20)]";
      case "neutral":
      default:
        return "text-[var(--ui-text-secondary)] hover:text-[var(--ui-text-primary)] hover:bg-[var(--ui-bg-muted)] hover:border-[var(--ui-border-strong)]";
    }
  };

  // ── MODO 1: Acciones directas en línea (<= 4) con Tooltip flotante ─────────
  if (!shouldCollapseToMenu) {
    return (
      <div className={`flex items-center justify-center gap-1 ${className}`}>
        {actions.map((action) => {
          const btn = (
            <button
              key={action.key}
              type="button"
              onClick={action.onClick}
              disabled={action.disabled}
              aria-label={action.label}
              className={`
                flex items-center justify-center w-8 h-8 rounded-[var(--ui-radius-md)]
                border border-transparent transition-all duration-150 cursor-pointer
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-primary)]
                disabled:opacity-40 disabled:cursor-not-allowed
                ${getInlineBtnStyles(action.variant)}
              `}
            >
              <span className="flex items-center justify-center text-sm">
                {action.icon}
              </span>
            </button>
          );

          return (
            <Tooltip
              key={action.key}
              title={action.tooltip ?? action.label}
              placement="top"
              arrow={{ pointAtCenter: true }}
            >
              {btn}
            </Tooltip>
          );
        })}
      </div>
    );
  }

  // ── MODO 2: Colapso a Menú Personalizado (•••) (> 4 acciones) ──────────────
  // Separar acciones destructivas de las normales
  const normalActions = actions.filter((a) => a.variant !== "danger");
  const dangerActions = actions.filter((a) => a.variant === "danger");

  const renderDropdownMenu = () => (
    <div
      role="menu"
      className="
        min-w-[190px] p-1.5 rounded-[var(--ui-radius-lg)]
        bg-[var(--ui-bg-surface)] border border-[var(--ui-border-soft)]
        shadow-xl animate-fadeIn origin-top-right select-none z-50
      "
      style={{
        boxShadow: "0 12px 28px rgba(0, 0, 0, 0.2), 0 4px 10px rgba(0, 0, 0, 0.1)",
      }}
    >
      {/* Acciones principales / normales (Ver, Editar, Consultar, etc.) */}
      {normalActions.map((action) => (
        <button
          key={action.key}
          type="button"
          disabled={action.disabled}
          onClick={() => {
            setDropdownOpen(false);
            action.onClick();
          }}
          className={`
            flex items-center gap-2.5 w-full px-3 py-2 text-xs sm:text-sm font-medium
            rounded-[var(--ui-radius-sm)] text-left transition-colors cursor-pointer
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-primary)]
            disabled:opacity-40 disabled:cursor-not-allowed
            ${
              action.variant === "primary"
                ? "text-[var(--ui-primary)] hover:bg-[var(--ui-primary-soft)]"
                : "text-[var(--ui-text-primary)] hover:bg-[var(--ui-bg-muted)] hover:text-[var(--ui-primary)]"
            }
          `}
        >
          <span
            className={`flex items-center shrink-0 ${
              action.variant === "primary"
                ? "text-[var(--ui-primary)]"
                : "text-[var(--ui-text-secondary)]"
            }`}
          >
            {action.icon}
          </span>
          <span className="truncate">{action.label}</span>
        </button>
      ))}

      {/* Divisor sutil si conviven acciones normales y destructivas */}
      {normalActions.length > 0 && dangerActions.length > 0 && (
        <div className="my-1 border-t border-[var(--ui-border-soft)]" />
      )}

      {/* Acciones destructivas (Eliminar, Desactivar) */}
      {dangerActions.map((action) => (
        <button
          key={action.key}
          type="button"
          disabled={action.disabled}
          onClick={() => {
            setDropdownOpen(false);
            action.onClick();
          }}
          className="
            flex items-center gap-2.5 w-full px-3 py-2 text-xs sm:text-sm font-medium
            rounded-[var(--ui-radius-sm)] text-left transition-colors cursor-pointer
            text-[var(--ui-danger)] hover:bg-[var(--palette-red-20)]
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-danger)]
            disabled:opacity-40 disabled:cursor-not-allowed
          "
        >
          <span className="flex items-center shrink-0 text-[var(--ui-danger)]">
            {action.icon}
          </span>
          <span className="truncate">{action.label}</span>
        </button>
      ))}
    </div>
  );

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <Dropdown
        open={dropdownOpen}
        onOpenChange={setDropdownOpen}
        trigger={["click"]}
        placement="bottomRight"
        popupRender={renderDropdownMenu}
      >
        <button
          type="button"
          aria-label="Más acciones"
          aria-expanded={dropdownOpen}
          aria-haspopup="menu"
          title="Más opciones"
          className={`
            flex items-center justify-center w-8 h-8 rounded-[var(--ui-radius-md)]
            transition-all duration-200 cursor-pointer select-none
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-primary)]
            ${
              dropdownOpen
                ? "bg-[var(--ui-primary-soft)] text-[var(--ui-primary)] border border-[var(--ui-primary)]"
                : "bg-[var(--ui-bg-muted)] hover:bg-[var(--ui-bg-surface)] text-[var(--ui-text-secondary)] hover:text-[var(--ui-text-primary)] border border-[var(--ui-border-soft)] hover:border-[var(--ui-border-strong)]"
            }
          `}
        >
          <MoreHorizontal size={15} />
        </button>
      </Dropdown>
    </div>
  );
};

// Alias de retrocompatibilidad para módulos que importan ActionsMenu
export const ActionsMenu = RowActions;
export type { RowActionItem as ActionItem };
