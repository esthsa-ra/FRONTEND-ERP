import React from "react";
import { ArrowLeft } from "lucide-react";
import { Button, type ButtonVariant } from "@/shared/components/atoms/Button";
import { Breadcrumbs, type BreadcrumbItem } from "./Breadcrumbs";

export interface PageActionItem {
  key: string;
  label: string;
  icon?: React.ReactNode;
  onClick: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  tooltip?: string;
  loading?: boolean;
}

export interface PageHeaderProps {
  /** Título principal de la página */
  title: React.ReactNode;
  /** Descripción breve o subtítulo explicativo de la finalidad */
  subtitle?: React.ReactNode;
  /** Alias para subtitle para máxima compatibilidad */
  description?: React.ReactNode;
  /** Migas de pan de navegación */
  breadcrumbs?: BreadcrumbItem[];
  /** Acción de retorno si aplica */
  onBack?: () => void;
  /** Tooltip del botón volver */
  backTooltip?: string;
  /** Botones y acciones directas (ReactNode) */
  actions?: React.ReactNode;
  /** Lista de acciones estructuradas para renderizado automático con Button */
  actionsList?: PageActionItem[];
  /** Elemento extra junto al título (tags, badges de estado, etc.) */
  extra?: React.ReactNode;
  className?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  description,
  breadcrumbs,
  onBack,
  backTooltip = "Volver",
  actions,
  actionsList,
  extra,
  className = "",
}) => {
  const resolvedSubtitle = subtitle ?? description;

  return (
    <header className={`space-y-3 pb-2 w-full select-none ${className}`}>
      {/* ── Breadcrumb de navegación superior ──────────────────────────────── */}
      {breadcrumbs && breadcrumbs.length > 0 && (
        <Breadcrumbs items={breadcrumbs} />
      )}

      {/* ── Distribución en Dos Zonas (Izquierda: Título/Desc | Derecha: Acciones) ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Zona Izquierda */}
        <div className="flex items-start sm:items-center gap-3 min-w-0">
          {onBack && (
            <Button
              icon={<ArrowLeft size={16} />}
              onClick={onBack}
              tooltip={backTooltip}
              className="shrink-0 mt-0.5 sm:mt-0"
              size="middle"
            />
          )}

          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-xl md:text-2xl font-bold tracking-tight text-[var(--ui-text-primary)] m-0 truncate">
                {title}
              </h1>
              {extra}
            </div>

            {resolvedSubtitle && (
              <p className="text-xs md:text-sm text-[var(--ui-text-secondary)] m-0 mt-1 truncate max-w-2xl font-normal leading-relaxed">
                {resolvedSubtitle}
              </p>
            )}
          </div>
        </div>

        {/* Zona Derecha: Botones de Acción */}
        {(actions || (actionsList && actionsList.length > 0)) && (
          <div className="flex items-center gap-2.5 flex-wrap shrink-0 justify-start sm:justify-end">
            {actionsList?.map((action) => (
              <Button
                key={action.key}
                variant={action.variant ?? "default"}
                icon={action.icon}
                onClick={action.onClick}
                disabled={action.disabled}
                loading={action.loading}
                tooltip={action.tooltip}
              >
                {action.label}
              </Button>
            ))}
            {actions}
          </div>
        )}
      </div>
    </header>
  );
};
