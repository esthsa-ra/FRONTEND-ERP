// src/feature/security/roles/pages/RolesPage.tsx
import { Plus } from "lucide-react";
import { useMemo, useState } from "react";

import { PERMISSIONS, useViewer } from "@/feature/auth";
import { getErrorMessage } from "@/shared/api/error.handler";
import { Button } from "@/shared/components/atoms/Button";
import { ConfirmDialog } from "@/shared/components/molecules/overlays/ConfirmDialog";
import { ListPageTemplate } from "@/shared/components/templates/ListPageTemplate";
import { useFormModal } from "@/shared/hooks/useFormModal";

import { RoleCopyModal } from "../components/RoleCopyModal";
import { RoleDetailModal } from "../components/RoleDetailModal";
import { RoleFormModal } from "../components/RoleFormModal";
import { getRoleColumns } from "../config/role-columns";
import { useRoleMutations } from "../hooks/useRoleMutations";
import { useRoles } from "../hooks/useRoles";
import type { Role, RoleFormValues } from "../types/role.types";

export default function RolesPage() {
  const { has } = useViewer();
  const list = useRoles();
  const { create, update, remove, copy } = useRoleMutations();

  const formModal = useFormModal<Role>();
  const copyModal = useFormModal<Role>();
  const [detailRole, setDetailRole] = useState<Role | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Role | null>(null);

  const canCreate = has(PERMISSIONS.roles.crear);
  const canEdit = has(PERMISSIONS.roles.editar);
  const canDelete = has(PERMISSIONS.roles.eliminar);

  const columns = useMemo(
    () =>
      getRoleColumns({
        onView: (role) => setDetailRole(role),
        onEdit: canEdit ? (role) => formModal.openEdit(role) : undefined,
        onCopy: canCreate ? (role) => copyModal.openEdit(role) : undefined,
        onDelete: canDelete ? (role) => setDeleteTarget(role) : undefined,
      }),
    [canCreate, canEdit, canDelete, formModal, copyModal],
  );

  const { table } = list;

  const handleFormSubmit = async (values: RoleFormValues) => {
    if (formModal.item) {
      await update.mutateAsync({ id: formModal.item.id, values });
    } else {
      await create.mutateAsync(values);
    }
  };

  const handleCopySubmit = async (newName: string) => {
    if (!copyModal.item) return;
    await copy.mutateAsync({ sourceRole: copyModal.item, newName });
  };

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
      <ListPageTemplate<Role>
        header={{
          title: "Gestión de Roles",
          subtitle: "Gestiona los roles de los usuarios y sus permisos asociados.",
          breadcrumbs: [
            { label: "Seguridad" },
            { label: "Roles" },
          ],
          actions: canCreate ? (
            <Button type="primary" icon={<Plus size={16} />} onClick={formModal.openCreate}>
              Nuevo Rol
            </Button>
          ) : undefined,
        }}
        toolbar={{
          searchValue: table.search,
          onSearchChange: table.setSearch,
          searchPlaceholder: "Buscar rol...",
          shownCount: list.items.length,
          totalCount: list.total,
          onRefresh: () => void list.refetch(),
          isRefreshing: list.isFetching,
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
          emptyText: "No se encontraron roles registrados",
        }}
        pagination={{
          resetKey: table.search,
          current: table.page,
          pageSize: table.pageSize,
          total: list.total,
          onChange: (page, pageSize) => {
            table.setPage(page);
            if (pageSize && pageSize !== table.pageSize) table.setPageSize(pageSize);
          },
        }}
        error={
          list.error
            ? {
                title: "Error al cargar roles",
                message: getErrorMessage(list.error),
                onRetry: () => void list.refetch(),
              }
            : null
        }
      />

      {/* Modal Crear / Editar Rol */}
      <RoleFormModal
        open={formModal.open}
        role={formModal.item}
        onClose={formModal.close}
        isSubmitting={create.isPending || update.isPending}
        onSubmit={handleFormSubmit}
      />

      {/* Modal Duplicar Rol */}
      <RoleCopyModal
        open={copyModal.open}
        role={copyModal.item}
        onClose={copyModal.close}
        isSubmitting={copy.isPending}
        onSubmit={handleCopySubmit}
      />

      {/* Modal Detalle del Rol */}
      <RoleDetailModal
        open={Boolean(detailRole)}
        role={detailRole}
        onClose={() => setDetailRole(null)}
      />

      {/* Confirmar Eliminación */}
      {deleteTarget && (
        <ConfirmDialog
          open={Boolean(deleteTarget)}
          variant="danger"
          title={`¿Eliminar el rol "${deleteTarget.name}"?`}
          description={`Se desvinculará este rol de los ${deleteTarget.usersCount} usuarios que lo tengan asignado.`}
          confirmLabel="Eliminar rol"
          cancelLabel="Cancelar"
          isLoading={remove.isPending}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </>
  );
}
