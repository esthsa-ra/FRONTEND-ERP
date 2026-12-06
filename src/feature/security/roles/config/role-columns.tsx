// src/feature/security/roles/config/role-columns.tsx
import { Copy, Eye, Pencil, Trash2 } from "lucide-react";

import { StatusBadge } from "@/shared/components/molecules/data-display/StatusBadge";
import { RowActions, type RowActionItem } from "@/shared/components/molecules/data-display/RowActions";
import type { DataTableColumn } from "@/shared/components/organisms/DataTable";
import { formatDate } from "@/shared/lib/date.utils";

import type { Role } from "../types/role.types";
import { isProtectedRole } from "./role.rules";

interface RoleColumnActions {
  onView?: (role: Role) => void;
  onEdit?: (role: Role) => void;
  onCopy?: (role: Role) => void;
  onDelete?: (role: Role) => void;
}

export function getRoleColumns({
  onView,
  onEdit,
  onCopy,
  onDelete,
}: RoleColumnActions = {}): DataTableColumn<Role>[] {
  const columns: DataTableColumn<Role>[] = [
    {
      key: "name",
      title: "Rol",
      dataIndex: "name",
      sortable: true,
      render: (name: unknown, role: Role) => {
        const locked = isProtectedRole(role);
        return (
          <div className="flex items-center gap-2 font-medium text-[var(--ui-text-primary)]">
            <span>{String(name)}</span>
            {locked && <StatusBadge variant="warning">Sistema</StatusBadge>}
          </div>
        );
      },
    },
    {
      key: "permissionsCount",
      title: "Permisos asignados",
      dataIndex: "permissionsCount",
      render: (count: unknown) => (
        <StatusBadge variant={Number(count) > 0 ? "info" : "neutral"}>
          {`${Number(count ?? 0)} permisos`}
        </StatusBadge>
      ),
    },
    {
      key: "usersCount",
      title: "Usuarios",
      dataIndex: "usersCount",
      render: (count: unknown) => (
        <span className="text-xs font-medium text-[var(--ui-text-secondary)]">
          {Number(count ?? 0)} usuarios
        </span>
      ),
    },
    {
      key: "createdAt",
      title: "Fecha de creación",
      dataIndex: "createdAt",
      render: (value: unknown) => (
        <span className="text-xs text-[var(--ui-text-secondary)]">
          {formatDate(value as string | null)}
        </span>
      ),
    },
  ];

  if (onView || onEdit || onCopy || onDelete) {
    columns.push({
      key: "actions",
      title: "Acciones",
      dataIndex: "id",
      width: 140,
      align: "center",
      render: (_value, role: Role) => {
        const locked = isProtectedRole(role);
        const actions: RowActionItem[] = [];

        if (onView) {
          actions.push({
            key: "view",
            label: "Ver detalles",
            icon: <Eye size={15} />,
            onClick: () => onView(role),
            variant: "primary",
            tooltip: "Ver permisos",
          });
        }

        if (onEdit) {
          actions.push({
            key: "edit",
            label: "Editar rol",
            icon: <Pencil size={15} />,
            disabled: locked,
            onClick: () => onEdit(role),
            variant: "primary",
            tooltip: locked ? "Rol de sistema protegido" : "Editar rol",
          });
        }

        if (onCopy) {
          actions.push({
            key: "copy",
            label: "Duplicar rol",
            icon: <Copy size={15} />,
            onClick: () => onCopy(role),
            variant: "primary",
            tooltip: "Duplicar rol",
          });
        }

        if (onDelete) {
          actions.push({
            key: "delete",
            label: "Eliminar rol",
            icon: <Trash2 size={15} />,
            disabled: locked,
            onClick: () => onDelete(role),
            variant: "danger",
            tooltip: locked ? "Rol de sistema protegido" : "Eliminar rol",
          });
        }

        return <RowActions actions={actions} maxInline={4} />;
      },
    });
  }

  return columns;
}
