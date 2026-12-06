// src/feature/security/matrix/components/MatrixConfirmModal.tsx
import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import React, { useMemo } from "react";

import { Button } from "@/shared/components/atoms/Button";
import { Modal } from "@/shared/components/molecules/overlays/Modal";

import type { MatrixChange } from "../types/matrix.types";

interface MatrixConfirmModalProps {
  open: boolean;
  changes: MatrixChange[];
  isLoading: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

export const MatrixConfirmModal: React.FC<MatrixConfirmModalProps> = ({
  open,
  changes,
  isLoading,
  onConfirm,
  onClose,
}) => {
  const changesByRole = useMemo(() => {
    const map = new Map<string, { added: string[]; removed: string[] }>();
    changes.forEach((c) => {
      if (!map.has(c.roleName)) {
        map.set(c.roleName, { added: [], removed: [] });
      }
      const item = map.get(c.roleName)!;
      if (c.action === "add") item.added.push(c.permissionName);
      else item.removed.push(c.permissionName);
    });
    return map;
  }, [changes]);

  return (
    <Modal
      open={open}
      title="Confirmar cambios en la Matriz"
      description={`Estás a punto de guardar ${changes.length} cambio(s) en las asignaciones de permisos.`}
      onCancel={onClose}
      footer={[
        <Button key="cancel" type="default" disabled={isLoading} onClick={onClose}>
          Cancelar
        </Button>,
        <Button key="submit" type="primary" loading={isLoading} onClick={onConfirm}>
          Guardar Cambios
        </Button>,
      ]}
      width={560}
    >
      <div className="flex flex-col gap-4 py-2">
        <div className="flex items-start gap-3 p-3 rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-800 text-xs">
          <AlertTriangle size={18} className="text-amber-600 shrink-0 mt-0.5" />
          <p>
            Esta acción modificará en tiempo real las capacidades de los usuarios que tengan
            asignados estos roles.
          </p>
        </div>

        <div className="max-h-64 overflow-y-auto divide-y divide-[var(--ui-border)] border border-[var(--ui-border)] rounded-md">
          {Array.from(changesByRole.entries()).map(([roleName, delta]) => (
            <div key={roleName} className="p-3 flex flex-col gap-1.5 text-xs">
              <span className="font-semibold text-[var(--ui-text-primary)]">{roleName}</span>

              {delta.added.length > 0 && (
                <div className="flex items-start gap-1.5 text-emerald-700">
                  <CheckCircle2 size={14} className="shrink-0 mt-0.5" />
                  <span>
                    <strong>+{delta.added.length} permiso(s):</strong> {delta.added.join(", ")}
                  </span>
                </div>
              )}

              {delta.removed.length > 0 && (
                <div className="flex items-start gap-1.5 text-rose-700">
                  <XCircle size={14} className="shrink-0 mt-0.5" />
                  <span>
                    <strong>-{delta.removed.length} permiso(s):</strong> {delta.removed.join(", ")}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
};
