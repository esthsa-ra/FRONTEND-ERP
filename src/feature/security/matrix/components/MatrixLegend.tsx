// src/feature/security/matrix/components/MatrixLegend.tsx
import { Check, Plus, Minus } from "lucide-react";
import React from "react";

export const MatrixLegend: React.FC = () => {
  return (
    <div className="flex flex-wrap items-center gap-4 py-2 px-3 rounded-lg border border-[var(--ui-border)] bg-[var(--ui-surface)] text-xs text-[var(--ui-text-secondary)]">
      <span className="font-semibold text-[var(--ui-text-primary)]">Leyenda:</span>

      <div className="flex items-center gap-1.5">
        <span className="inline-flex items-center justify-center h-4 w-4 rounded bg-[var(--ui-primary)] text-white">
          <Check size={11} strokeWidth={3} />
        </span>
        <span>Asignado</span>
      </div>

      <div className="flex items-center gap-1.5">
        <span className="inline-flex items-center justify-center h-4 w-4 rounded border border-[var(--ui-border)] bg-[var(--ui-surface)]" />
        <span>No asignado</span>
      </div>

      <div className="flex items-center gap-1.5">
        <span className="inline-flex items-center justify-center h-4 w-4 rounded bg-emerald-500/15 border border-emerald-500 text-emerald-600">
          <Plus size={11} strokeWidth={3} />
        </span>
        <span className="text-emerald-700 font-medium">Recién otorgado (pendiente)</span>
      </div>

      <div className="flex items-center gap-1.5">
        <span className="inline-flex items-center justify-center h-4 w-4 rounded bg-rose-500/15 border border-rose-500 text-rose-600">
          <Minus size={11} strokeWidth={3} />
        </span>
        <span className="text-rose-700 font-medium">Recién quitado (pendiente)</span>
      </div>
    </div>
  );
};
