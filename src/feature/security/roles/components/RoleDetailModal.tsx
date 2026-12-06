// src/feature/security/roles/components/RoleDetailModal.tsx
import { Shield, Users, Key, Calendar } from "lucide-react";
import { useMemo } from "react";

import { Button } from "@/shared/components/atoms/Button";
import { StatusBadge } from "@/shared/components/molecules/data-display/StatusBadge";
import { Modal } from "@/shared/components/molecules/overlays/Modal";
import { formatDate } from "@/shared/lib/date.utils";

import { isProtectedRole } from "../config/role.rules";
import type { Role } from "../types/role.types";

interface RoleDetailModalProps {
  open: boolean;
  role: Role | null;
  onClose: () => void;
}

export function RoleDetailModal({ open, role, onClose }: RoleDetailModalProps) {
  const permissionsByModule = useMemo(() => {
    if (!role) return {};
    const map: Record<string, string[]> = {};
    role.permissions.forEach((p) => {
      if (!map[p.module]) map[p.module] = [];
      map[p.module].push(p.action);
    });
    return map;
  }, [role]);

  if (!role) return null;

  const isSystemRole = isProtectedRole(role);

  return (
    <Modal
      open={open}
      title={role.name}
      description="Detalles del rol y permisos asignados"
      onCancel={onClose}
      footer={[
        <Button key="close" type="default" onClick={onClose}>
          Cerrar
        </Button>,
      ]}
      width={640}
    >
      <div className="flex flex-col gap-5 py-2">
        {/* Métricas rápidas */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 rounded-lg border border-[var(--ui-border)] bg-[var(--ui-surface)] flex flex-col gap-1">
            <span className="flex items-center gap-1.5 text-xs text-[var(--ui-text-muted)]">
              <Shield size={14} className="text-[var(--ui-primary)]" />
              Tipo
            </span>
            <div className="mt-0.5">
              {isSystemRole ? (
                <StatusBadge variant="warning">Sistema</StatusBadge>
              ) : (
                <StatusBadge variant="info">Personalizado</StatusBadge>
              )}
            </div>
          </div>

          <div className="p-3 rounded-lg border border-[var(--ui-border)] bg-[var(--ui-surface)] flex flex-col gap-1">
            <span className="flex items-center gap-1.5 text-xs text-[var(--ui-text-muted)]">
              <Key size={14} className="text-[var(--ui-primary)]" />
              Permisos
            </span>
            <span className="text-sm font-semibold text-[var(--ui-text-primary)]">
              {role.permissionsCount}
            </span>
          </div>

          <div className="p-3 rounded-lg border border-[var(--ui-border)] bg-[var(--ui-surface)] flex flex-col gap-1">
            <span className="flex items-center gap-1.5 text-xs text-[var(--ui-text-muted)]">
              <Users size={14} className="text-[var(--ui-primary)]" />
              Usuarios
            </span>
            <span className="text-sm font-semibold text-[var(--ui-text-primary)]">
              {role.usersCount}
            </span>
          </div>

          <div className="p-3 rounded-lg border border-[var(--ui-border)] bg-[var(--ui-surface)] flex flex-col gap-1">
            <span className="flex items-center gap-1.5 text-xs text-[var(--ui-text-muted)]">
              <Calendar size={14} className="text-[var(--ui-primary)]" />
              Creado
            </span>
            <span className="text-xs text-[var(--ui-text-secondary)]">
              {formatDate(role.createdAt)}
            </span>
          </div>
        </div>

        {/* Permisos por módulo */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold text-[var(--ui-text-primary)]">
            Permisos Activos ({role.permissionsCount})
          </span>

          {role.permissionsCount === 0 ? (
            <p className="text-xs text-[var(--ui-text-muted)] p-4 text-center border border-dashed border-[var(--ui-border)] rounded-md">
              Este rol no tiene permisos asignados todavía.
            </p>
          ) : (
            <div className="max-h-72 overflow-y-auto border border-[var(--ui-border)] rounded-md divide-y divide-[var(--ui-border)] bg-[var(--ui-surface)]">
              {Object.entries(permissionsByModule).map(([module, actions]) => (
                <div key={module} className="p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-xs font-semibold capitalize text-[var(--ui-primary)] w-36 shrink-0">
                    {module}
                  </span>
                  <div className="flex flex-wrap gap-1.5 flex-1">
                    {actions.map((act) => (
                      <span
                        key={act}
                        className="px-2 py-0.5 rounded text-[11px] font-medium bg-[var(--ui-border)] text-[var(--ui-text-primary)] capitalize"
                      >
                        {act}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
