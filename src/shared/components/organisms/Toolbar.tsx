import React from "react";
import { SearchInput } from "@/shared/components/molecules/forms/SearchInput";
import { Button } from "@/shared/components/atoms/Button";
import { RefreshCw } from "lucide-react";

export interface ToolbarProps {
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  searchPlaceholder?: string;
  shownCount?: number;
  totalCount?: number;
  onRefresh?: () => void;
  isRefreshing?: boolean;
  actions?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  searchValue,
  onSearchChange,
  searchPlaceholder = "Buscar...",
  shownCount,
  totalCount,
  onRefresh,
  isRefreshing = false,
  actions,
  children,
  className = "",
}) => {
  return (
    <div className={`flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 py-2 w-full ${className}`}>
      {/* Izquierda: Búsqueda y contador */}
      <div className="flex items-center gap-3 flex-1 max-w-md">
        {onSearchChange && (
          <div className="w-full">
            <SearchInput
              value={searchValue}
              onSearchChange={onSearchChange}
              placeholder={searchPlaceholder}
            />
          </div>
        )}

        {totalCount !== undefined && (
          <span className="text-xs text-[var(--ui-text-secondary)] whitespace-nowrap hidden sm:inline-block">
            {shownCount !== undefined ? (
              <>
                Mostrando <strong className="text-[var(--ui-text-primary)]">{shownCount}</strong> de <strong>{totalCount}</strong>
              </>
            ) : (
              <>
                Total: <strong className="text-[var(--ui-text-primary)]">{totalCount}</strong>
              </>
            )}
          </span>
        )}

        {onRefresh && (
          <Button
            icon={<RefreshCw size={14} className={isRefreshing ? "animate-spin" : ""} />}
            onClick={onRefresh}
            tooltip="Actualizar lista"
          />
        )}
      </div>

      {/* Derecha: Acciones personalizadas */}
      {(actions || children) && (
        <div className="flex items-center gap-2 flex-wrap justify-end">
          {actions}
          {children}
        </div>
      )}
    </div>
  );
};

