import React, { useState } from "react";
import { Filter, ChevronDown, ChevronUp, RotateCcw, Check } from "lucide-react";
import { Button } from "@/shared/components/atoms/Button";
import { Badge } from "@/shared/components/atoms/Badge";

export interface FilterItem {
  id: string;
  label: string;
  component: React.ReactNode;
}

export interface FilterPanelProps {
  filters: FilterItem[];
  activeCount?: number;
  onApply?: () => void;
  onReset?: () => void;
  className?: string;
  maxInline?: number;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
  filters,
  activeCount = 0,
  onApply,
  onReset,
  className = "",
  maxInline = 3,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (filters.length === 0) return null;

  const inlineFilters = filters.slice(0, maxInline);
  const collapsibleFilters = filters.slice(maxInline);
  const hasMore = collapsibleFilters.length > 0;

  return (
    <div className={`p-4 bg-[var(--ui-bg-surface)] rounded-[var(--ui-radius-lg)] ui-border space-y-3 ${className}`}>
      {/* Barra superior con filtros inline (hasta 3) y acciones */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 flex-1">
          {inlineFilters.map((f) => (
            <div key={f.id} className="w-full">
              {f.component}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 justify-end shrink-0 pt-1 lg:pt-0">
          {hasMore && (
            <Badge count={isExpanded ? 0 : Math.max(0, activeCount - inlineFilters.length)} size="small">
              <Button
                icon={<Filter size={14} />}
                onClick={() => setIsExpanded(!isExpanded)}
              >
                {isExpanded ? "Menos filtros" : "Más filtros"}
                {isExpanded ? <ChevronUp size={14} className="ml-1" /> : <ChevronDown size={14} className="ml-1" />}
              </Button>
            </Badge>
          )}

          {onReset && (
            <Button
              icon={<RotateCcw size={14} />}
              onClick={onReset}
              tooltip="Limpiar todos los filtros"
            >
              Limpiar
            </Button>
          )}

          {onApply && (
            <Button
              type="primary"
              icon={<Check size={14} />}
              onClick={onApply}
            >
              Aplicar
            </Button>
          )}
        </div>
      </div>

      {/* Contenedor que se abre hacia abajo si hay más de 3 filtros */}
      {hasMore && isExpanded && (
        <div className="pt-3 border-t border-[var(--ui-border-soft)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 animate-fadeIn">
          {collapsibleFilters.map((f) => (
            <div key={f.id} className="w-full">
              {f.component}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

