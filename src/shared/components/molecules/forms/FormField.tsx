import React from "react";
import { Info } from "lucide-react";
import { Tooltip } from "@/shared/components/atoms/Tooltip";

export interface FormFieldProps {
  id?: string;
  label?: React.ReactNode;
  required?: boolean;
  tooltip?: string;
  error?: string;
  hint?: string;
  className?: string;
  children: React.ReactNode;
}

export const FormField: React.FC<FormFieldProps> = ({
  id,
  label,
  required,
  tooltip,
  error,
  hint,
  className = "",
  children,
}) => {
  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {label && (
        <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--ui-text-secondary)]">
          <label htmlFor={id} className="cursor-pointer select-none">
            {label}
            {required && <span className="text-[var(--ui-danger)] ml-1">*</span>}
          </label>
          {tooltip && (
            <Tooltip title={tooltip}>
              <Info size={13} className="text-[var(--ui-text-tertiary)] hover:text-[var(--ui-text-primary)] cursor-pointer" />
            </Tooltip>
          )}
        </div>
      )}

      <div className="w-full">{children}</div>

      {error ? (
        <span className="text-xs text-[var(--ui-danger)] font-medium transition-all">
          {error}
        </span>
      ) : hint ? (
        <span className="text-xs text-[var(--ui-text-tertiary)]">
          {hint}
        </span>
      ) : null}
    </div>
  );
};

