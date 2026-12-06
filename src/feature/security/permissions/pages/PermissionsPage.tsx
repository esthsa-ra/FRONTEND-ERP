// src/feature/security/permissions/pages/PermissionsPage.tsx
import { Plus } from "lucide-react";
import { useMemo, useState } from "react";

import { PERMISSIONS, useViewer } from "@/feature/auth";
import { getErrorMessage } from "@/shared/api/error.handler";
import { Button } from "@/shared/components/atoms/Button";
import { SelectField } from "@/shared/components/molecules/forms/SelectField";
import { ConfirmDialog } from "@/shared/components/molecules/overlays/ConfirmDialog";
import { ListPageTemplate } from "@/shared/components/templates/ListPageTemplate";
import { useFormModal } from "@/shared/hooks/useFormModal";

import { PermissionFormModal } from "../components/PermissionFormModal";
import { getPermissionColumns } from "../config/permission-columns";
import { usePermissionList } from "../hooks/usePermissionList";
import { usePermissionMutations } from "../hooks/usePermissionMutations";
import type { Permission } from "../types/permission.types";

export default function PermissionsPage() {
  const { has } = useViewer();
  const list = usePermissionList();
  const { create, remove } = usePermissionMutations();
  const modal = useFormModal();

  const [deleteTarget, setDeleteTarget] = useState<Permission | null>(null);

  const canCreate = has(PERMISSIONS.permisos.crear);
  const canDelete = has(PERMISSIONS.permisos.eliminar);

  const columns = useMemo(
    () =>
      getPermissionColumns({
        onDelete: canDelete ? (permission: Permission) => setDeleteTarget(permission) : undefined,
      }),
    [canDelete],
  );

  const { table } = list;

  const moduleOptions = useMemo(
    () => list.groups.map((g) => ({ label: g.label, value: g.module })),
    [list.groups],
  );

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      await remove.mutateAsync(deleteTarget.id);
      setDeleteTarget(null);
    } catch {
      // Error manejado en hook
    }
  };

  return (
    <>
      <ListPageTemplate<Permission>
        header={{
          title: "Catálogo de Permisos",
          subtitle: "Visualiza y administra todos los permisos registrados en el sistema.",
          breadcrumbs: [
            { label: "Seguridad" },
            { label: "Permisos" },
          ],
          actions: canCreate ? (
            <Button type="primary" icon={<Plus size={16} />} onClick={modal.openCreate}>
              Nuevo Permiso
            </Button>
          ) : undefined,
        }}

        toolbar={{
          searchValue: table.search,
          onSearchChange: table.setSearch,
          searchPlaceholder: "Buscar permiso (ej. personas.ver)...",
          shownCount: list.items.length,
          totalCount: list.total,
          onRefresh: () => void list.refetch(),
          isRefreshing: list.isFetching,
        }}
        filters={{
          filters: [
            {
              id: "module",
              label: "Módulo",
              value: table.filters.module,
              displayValue: moduleOptions.find((o) => o.value === table.filters.module)?.label,
              onClear: () => table.setFilters({ module: undefined }),
              component: (
                <div className="w-full">
                  <span className="block text-xs font-medium text-[var(--ui-text-secondary)] mb-1">Módulo</span>
                  <SelectField
                    value={table.filters.module}
                    onChange={(val) => table.setFilters({ module: val as string | undefined })}
                    options={moduleOptions}
                    placeholder="Todos los módulos"
                    allowClear
                  />
                </div>
              ),
            },
          ],
          activeCount: table.activeFiltersCount,
          onReset: table.resetFilters,
        }}
        table={{
          columns,
          data: list.items,
          rowKey: "id",
          loading: list.isLoading,
          updating: list.isUpdating,
          sortField: table.sort?.field,
          sortOrder:
            table.sort?.order === "asc"
              ? "ascend"
              : table.sort?.order === "desc"
                ? "descend"
                : null,
          onSortChange: (field, order) => {
            table.setSort(field, order === "ascend" ? "asc" : order === "descend" ? "desc" : undefined);
          },
          emptyText: "No se encontraron permisos registrados",
        }}
        pagination={{
          // El endpoint entrega todos los permisos; la tabla pagina el resultado localmente.
          mode: "client",
          resetKey: [table.search, table.filters.module],
          current: table.page,
          pageSize: table.pageSize,
          total: list.total,
          onChange: (page, pageSize) => {
            if (pageSize !== table.pageSize) {
              table.setPageSize(pageSize);
              return;
            }
            table.setPage(page);
          },
        }}
        error={
          list.error
            ? {
                title: "Error al cargar permisos",
                message: getErrorMessage(list.error),
                onRetry: () => void list.refetch(),
              }
            : null
        }
      />

      <PermissionFormModal
        open={modal.open}
        onClose={modal.close}
        isSubmitting={create.isPending}
        onSubmit={(values) => create.mutateAsync(values)}
      />

      {deleteTarget && (
        <ConfirmDialog
          open={Boolean(deleteTarget)}
          variant="danger"
          title={`¿Eliminar permiso "${deleteTarget.name}"?`}
          description="Esta acción eliminará el permiso del sistema y se desvinculará de todos los roles asociados."
          confirmLabel="Eliminar permiso"
          cancelLabel="Cancelar"
          isLoading={remove.isPending}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </>
  );
}
