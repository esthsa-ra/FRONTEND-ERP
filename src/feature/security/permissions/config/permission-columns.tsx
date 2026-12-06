// src/feature/security/permissions/config/permission-columns.tsx
import { Trash2 } from "lucide-react";

import { StatusBadge } from "@/shared/components/molecules/data-display/StatusBadge";
import { RowActions } from "@/shared/components/molecules/data-display/RowActions";
import type { DataTableColumn } from "@/shared/components/organisms/DataTable";
import { formatDate } from "@/shared/lib/date.utils";

import { humanizeModule } from "../adapters/permission.adapter";
import type { Permission } from "../types/permission.types";

interface PermissionColumnsOptions {
  onDelete?: (permission: Permission) => void;
}

export function getPermissionColumns(
  options: PermissionColumnsOptions = {},
): DataTableColumn<Permission>[] {
  const columns: DataTableColumn<Permission>[] = [
    {
      key: "name",
      title: "Permiso",
      dataIndex: "name",
      sortable: true,
      render: (value) => (
        <code className="rounded bg-[var(--ui-bg-muted)] border border-[var(--ui-border-soft)] px-1.5 py-0.5 text-xs font-mono font-medium text-[var(--ui-text-primary)]">
          {String(value)}
        </code>
      ),
    },
    {
      key: "module",
      title: "Módulo",
      dataIndex: "module",
      render: (value) => (
        <StatusBadge variant="info">
          {humanizeModule(String(value))}
        </StatusBadge>
      ),
    },
    {
      key: "action",
      title: "Acción",
      dataIndex: "action",
      render: (value) => (
        <span className="capitalize text-xs font-medium text-[var(--ui-text-secondary)]">
          {String(value)}
        </span>
      ),
    },
    {
      key: "createdAt",
      title: "Creado",
      dataIndex: "createdAt",
      render: (value) => (
        <span className="text-xs text-[var(--ui-text-secondary)]">
          {formatDate(value as string | null)}
        </span>
      ),
    },
  ];

  if (options.onDelete) {
    const onDelete = options.onDelete;
    columns.push({
      key: "actions",
      title: "Acciones",
      dataIndex: "id",
      width: 70,
      align: "center",
      render: (_value, record) => (
        <RowActions
          actions={[
            {
              key: "delete",
              label: "Eliminar permiso",
              icon: <Trash2 size={15} />,
              onClick: () => onDelete(record),
              variant: "danger",
              tooltip: `Eliminar permiso ${record.name}`,
            },
          ]}
        />
      ),
    });
  }

  return columns;
}
