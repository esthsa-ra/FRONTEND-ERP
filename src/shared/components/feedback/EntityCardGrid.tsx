// src/shared/components/feedback/EntityCardGrid.tsx
//
// Grid reutilizable de tarjetas para pestañas de detalle de entidad (Contactos, Direcciones, Archivos y ya implemematremos mas ).
// Muestra los datos como tarjetas en una cuadrícula responsiva.
// Cada tarjeta tiene: iconos de acción (arriba a la derecha), etiqueta de categoría, dato principal y fechas.
// Sin lógica específica del módulo: columnas/iconos configurados mediante props.

import { memo } from "react";
import type { ReactNode } from "react";

// ─── Tipos ─────────────────────────────────────────────────────────────────

export interface CardAction {
  /** Clave única */
  key: string;
  /** Elemento de icono de Lucide */
  icon: ReactNode;
  /** Tooltip / aria-label */
  label: string;
  /** Manejador de clic: recibe el registro */
  onClick: () => void;
  /** Color para el icono */
  color?: string;
}

export interface EntityCardField {
  /** Texto de la etiqueta (ej. "Dirección:", "Código Postal:") */
  label: string;
  /** Texto del valor */
  value: string;
}

export interface EntityCardData {
  /** ID único */
  id: string | number;
  /** Etiqueta de categoría / tipo mostrada arriba (ej. "TELEFONO", "PARTICULAR") */
  categoryLabel: string;
  /** Color de la categoría: por defecto cyan */
  categoryColor?: string;
  /** Icono principal de la tarjeta (ej. Phone, Mail, MapPin) */
  icon?: ReactNode;
  /** Valor principal mostrado de forma destacada (ej. número de teléfono, correo) */
  primaryValue?: string;
  /** Campos clave-valor mostrados en el cuerpo de la tarjeta */
  fields?: EntityCardField[];
  /** Fecha "Registrado el:" */
  registeredDate?: string;
  /** Fecha "Actualizado el:" */
  updatedDate?: string;
  /** Iconos de acción para esta tarjeta */
  actions?: CardAction[];
  /** URL de imagen opcional (para direcciones, archivos) */
  imageUrl?: string | null;
}

export interface EntityCardGridProps {
  /** Arreglo de datos de tarjetas */
  cards: EntityCardData[];
  /** Texto de estado vacío */
  emptyText?: string;
}

// ─── Componente ─────────────────────────────────────────────────────────────

export const EntityCardGrid = memo(function EntityCardGrid({
  cards,
  emptyText = "No hay registros disponibles",
}: EntityCardGridProps) {
  if (cards.length === 0) {
    return (
      <div
        className="flex items-center justify-center py-12 rounded-lg"
        style={{
          background: "var(--color-bg-main-2)",
          border: "1px solid var(--color-border-light)",
        }}
      >
        <span
          className="text-sm"
          style={{ color: "var(--color-text-tertiary)" }}
        >
          {emptyText}
        </span>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
      {cards.map((card) => (
        <div
          key={card.id}
          className="flex flex-col rounded-lg overflow-hidden transition-all duration-200"
          style={{
            background: "var(--color-bg-main-2)",
            border: "1px solid var(--color-border-light)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "var(--color-blue-500)";
            e.currentTarget.style.boxShadow =
              "0 4px 16px rgba(19, 102, 245, 0.15)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "var(--color-border-light)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          {/* Imagen de la tarjeta (opcional: para direcciones) */}
          {card.imageUrl && (
            <div className="w-full h-28 overflow-hidden">
              <img
                src={card.imageUrl}
                alt={card.categoryLabel}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Cuerpo de la tarjeta */}
          <div className="flex flex-col gap-2 p-3 sm:p-4">
            {/* Fila superior: acciones */}
            {card.actions && card.actions.length > 0 && (
              <div className="flex items-center justify-end gap-1 -mt-1 -mr-1">
                {card.actions.map((action) => (
                  <button
                    key={action.key}
                    type="button"
                    onClick={action.onClick}
                    aria-label={action.label}
                    title={action.label}
                    className="
                      flex items-center justify-center w-7 h-7
                      transition-colors duration-150 cursor-pointer
                      border-none
                    "
                    style={{
                      borderRadius: 0,
                      background: "transparent",
                      color: action.color || "var(--color-blue-500)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background =
                        "var(--color-text-quaternary)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "transparent";
                    }}
                  >
                    {action.icon}
                  </button>
                ))}
              </div>
            )}

            {/* Icono + categoría */}
            <div className="flex flex-col items-center gap-2 py-2">
              {card.icon && (
                <span
                  className="flex items-center justify-center"
                  style={{
                    color: card.categoryColor || "var(--color-blue-500)",
                  }}
                >
                  {card.icon}
                </span>
              )}
              <span
                className="text-xs font-bold tracking-[0.15em] uppercase"
                style={{
                  color: card.categoryColor || "var(--color-cyan-500)",
                }}
              >
                {card.categoryLabel}
              </span>
              {card.primaryValue && (
                <span
                  className="text-sm font-medium text-center"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  {card.primaryValue}
                </span>
              )}
            </div>

            {/* Campos clave-valor (para direcciones) */}
            {card.fields && card.fields.length > 0 && (
              <div className="flex flex-col gap-1.5">
                {card.fields.map((field) => (
                  <div
                    key={field.label}
                    className="flex items-start gap-2 text-xs"
                  >
                    <span
                      className="font-medium flex-shrink-0"
                      style={{ color: "var(--color-text-tertiary)" }}
                    >
                      {field.label}
                    </span>
                    <span
                      className="font-medium"
                      style={{ color: "var(--color-text-secondary)" }}
                    >
                      {field.value}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Fechas */}
            {(card.registeredDate || card.updatedDate) && (
              <div
                className="flex flex-col gap-0.5 pt-2 mt-auto"
                style={{
                  borderTop: "1px solid var(--color-border-light)",
                }}
              >
                {card.registeredDate && (
                  <span
                    className="text-[11px]"
                    style={{ color: "var(--color-text-tertiary)" }}
                  >
                    Registrado el: {card.registeredDate}
                  </span>
                )}
                {card.updatedDate && (
                  <span
                    className="text-[11px]"
                    style={{ color: "var(--color-text-tertiary)" }}
                  >
                    Actualizado el: {card.updatedDate}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
});
