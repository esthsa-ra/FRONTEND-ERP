// src/feature/security/matrix/components/MatrixCell.tsx
import { Check, Plus, Minus } from "lucide-react";
import React from "react";

interface MatrixCellProps {
  assigned: boolean;
  isAdded: boolean;
  isRemoved: boolean;
  disabled?: boolean;
  onChange: () => void;
  ariaLabel: string;
}

export const MatrixCell: React.FC<MatrixCellProps> = ({
  assigned,
  isAdded,
  isRemoved,
  disabled = false,
  onChange,
  ariaLabel,
}) => {
  let bgClass = "bg-[var(--ui-surface)] border-[var(--ui-border)] hover:border-[var(--ui-primary)]";
  let icon = null;

  if (isAdded) {
    bgClass = "bg-emerald-500/15 border-emerald-500 text-emerald-600 font-semibold";
    icon = <Plus size={13} strokeWidth={3} className="text-emerald-600" />;
  } else if (isRemoved) {
    bgClass = "bg-rose-500/15 border-rose-500 text-rose-600 font-semibold";
    icon = <Minus size={13} strokeWidth={3} className="text-rose-600" />;
  } else if (assigned) {
    bgClass = "bg-[var(--ui-primary)] border-[var(--ui-primary)] text-white";
    icon = <Check size={13} strokeWidth={3} className="text-white" />;
  }

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={assigned}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={onChange}
      className={`relative inline-flex items-center justify-center h-6 w-6 rounded border transition-all select-none ${bgClass} ${
        disabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer"
      }`}
    >
      {icon}
    </button>
  );
};
