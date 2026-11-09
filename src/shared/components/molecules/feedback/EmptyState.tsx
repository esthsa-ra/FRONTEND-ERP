import React from "react";
import { Inbox } from "lucide-react";
import { Button } from "@/shared/components/atoms/Button";

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title = "No se encontraron resultados",
  description = "No hay registros disponibles para mostrar con los criterios actuales.",
  actionLabel,
  onAction,
  className = "",
}) => {
  return (
    <div className={`flex flex-col items-center justify-center py-12 px-4 text-center gap-3 ${className}`}>
      <div className="w-14 h-14 rounded-full bg-[var(--ui-bg-muted)] text-[var(--ui-text-tertiary)] flex items-center justify-center">
        {icon ?? <Inbox size={28} />}
      </div>
      <div className="flex flex-col gap-1 max-w-sm">
        <h4 className="text-base font-semibold text-[var(--ui-text-primary)] m-0">
          {title}
        </h4>
        {description && (
          <p className="text-xs md:text-sm text-[var(--ui-text-secondary)] m-0">
            {description}
          </p>
        )}
      </div>
      {actionLabel && onAction && (
        <Button type="primary" onClick={onAction} className="mt-2">
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

