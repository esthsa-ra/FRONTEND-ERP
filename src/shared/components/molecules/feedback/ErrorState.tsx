import React from "react";
import { AlertCircle, RotateCcw } from "lucide-react";
import { Button } from "@/shared/components/atoms/Button";

export interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  retryLabel?: string;
  className?: string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = "Ocurrió un error al cargar la información",
  message = "No pudimos conectar con el servidor o procesar la solicitud. Por favor intenta nuevamente.",
  onRetry,
  retryLabel = "Reintentar",
  className = "",
}) => {
  return (
    <div className={`flex flex-col items-center justify-center py-12 px-4 text-center gap-3 ${className}`}>
      <div className="w-14 h-14 rounded-full bg-[color-mix(in_srgb,var(--ui-danger)_12%,transparent)] text-[var(--ui-danger)] flex items-center justify-center">
        <AlertCircle size={28} />
      </div>
      <div className="flex flex-col gap-1 max-w-sm">
        <h4 className="text-base font-semibold text-[var(--ui-text-primary)] m-0">
          {title}
        </h4>
        {message && (
          <p className="text-xs md:text-sm text-[var(--ui-text-secondary)] m-0">
            {message}
          </p>
        )}
      </div>
      {onRetry && (
        <Button
          icon={<RotateCcw size={15} />}
          onClick={onRetry}
          className="mt-2"
        >
          {retryLabel}
        </Button>
      )}
    </div>
  );
};