// src/feature/security/roles/components/RoleFormModal.tsx
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { usePermissionGroups } from "@/feature/security/permissions";
import { FormField } from "@/shared/components/molecules/forms/FormField";
import { FormModal } from "@/shared/components/organisms/FormModal";

import { roleSchema, type RoleFormSchemaValues } from "../schemas/role.schema";
import type { Role, RoleFormValues } from "../types/role.types";

interface RoleFormModalProps {
  open: boolean;
  role: Role | null;
  onClose: () => void;
  onSubmit: (values: RoleFormValues) => Promise<unknown>;
  isSubmitting: boolean;
}

export function RoleFormModal({
  open,
  role,
  onClose,
  onSubmit,
  isSubmitting,
}: RoleFormModalProps) {
  const isEdit = Boolean(role);
  const groupsQuery = usePermissionGroups();

  const [selectedPermissions, setSelectedPermissions] = useState<Set<number>>(new Set());

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RoleFormSchemaValues>({
    resolver: zodResolver(roleSchema),
    defaultValues: { name: "", guard_name: "api", permissions: [] },
  });

  useEffect(() => {
    if (open) {
      if (role) {
        reset({
          name: role.name,
          guard_name: (role.guardName as "api" | "web") || "api",
          permissions: role.permissionIds,
        });
        setSelectedPermissions(new Set(role.permissionIds));
      } else {
        reset({ name: "", guard_name: "api", permissions: [] });
        setSelectedPermissions(new Set());
      }
    }
  }, [open, role, reset]);

  const togglePermission = (id: number) => {
    setSelectedPermissions((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleGroup = (ids: number[]) => {
    setSelectedPermissions((prev) => {
      const next = new Set(prev);
      const allSelected = ids.every((id) => next.has(id));
      if (allSelected) {
        ids.forEach((id) => next.delete(id));
      } else {
        ids.forEach((id) => next.add(id));
      }
      return next;
    });
  };

  const handleFormSubmit = async (values: RoleFormSchemaValues) => {
    try {
      await onSubmit({
        name: values.name,
        guard_name: values.guard_name,
        permissions: Array.from(selectedPermissions),
      });
      onClose();
    } catch {
      // Error manejado en hook
    }
  };

  return (
    <FormModal
      open={open}
      title={isEdit ? `Editar Rol: ${role?.name}` : "Crear Nuevo Rol"}
      subtitle={
        isEdit
          ? "Modifica el nombre y permisos asociados al rol"
          : "Define el nombre del nuevo rol y asigna sus permisos iniciales"
      }
      onClose={onClose}
      onSubmit={() => void handleSubmit(handleFormSubmit)()}
      isLoading={isSubmitting}
      submitLabel={isEdit ? "Guardar cambios" : "Crear rol"}
      width={680}
    >
      <form onSubmit={(e) => { e.preventDefault(); void handleSubmit(handleFormSubmit)(); }} noValidate className="flex flex-col gap-5">
        <FormField
          id="role-name"
          label="Nombre del rol"
          required
          error={errors.name?.message}
          hint="Ej. Administrador de Ventas, Cajero Principal, Supervisor"
        >
          <input
            id="role-name"
            type="text"
            placeholder="ej. Supervisor de Inventario"
            autoFocus
            disabled={isSubmitting}
            className="w-full px-3 py-2 rounded-md text-sm border border-[var(--ui-border)] bg-[var(--ui-surface)] text-[var(--ui-text-primary)] outline-none focus:border-[var(--ui-primary)] focus:ring-2 focus:ring-[var(--ui-primary)]/20 transition-all disabled:opacity-60"
            {...register("name")}
          />
        </FormField>

        {/* Sección de Permisos agrupados */}
        <div className="flex flex-col gap-2 pt-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--ui-text-primary)]">
              Permisos asignados ({selectedPermissions.size})
            </span>
            <span className="text-xs text-[var(--ui-text-muted)]">
              Selecciona las capacidades que tendrá este rol
            </span>
          </div>

          <div className="max-h-80 overflow-y-auto border border-[var(--ui-border)] rounded-md divide-y divide-[var(--ui-border)] bg-[var(--ui-surface)]">
            {(groupsQuery.data ?? []).map((group) => {
              const groupIds = group.permissions.map((p) => p.id);
              const allChecked = groupIds.length > 0 && groupIds.every((id) => selectedPermissions.has(id));
              const someChecked = groupIds.some((id) => selectedPermissions.has(id)) && !allChecked;

              return (
                <div key={group.module} className="p-3">
                  <div className="flex items-center justify-between mb-2">
                    <button
                      type="button"
                      onClick={() => toggleGroup(groupIds)}
                      className="text-xs font-semibold text-[var(--ui-primary)] hover:underline flex items-center gap-1.5"
                    >
                      <input
                        type="checkbox"
                        checked={allChecked}
                        ref={(el) => {
                          if (el) el.indeterminate = someChecked;
                        }}
                        onChange={() => toggleGroup(groupIds)}
                        className="cursor-pointer rounded border-[var(--ui-border)] text-[var(--ui-primary)] focus:ring-[var(--ui-primary)]"
                      />
                      <span>Módulo {group.label}</span>
                    </button>
                    <span className="text-[11px] text-[var(--ui-text-muted)]">
                      {groupIds.filter((id) => selectedPermissions.has(id)).length}/{groupIds.length}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pl-5">
                    {group.permissions.map((p) => {
                      const isChecked = selectedPermissions.has(p.id);
                      return (
                        <label
                          key={p.id}
                          className="flex items-center gap-2 text-xs text-[var(--ui-text-secondary)] hover:text-[var(--ui-text-primary)] cursor-pointer select-none"
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => togglePermission(p.id)}
                            className="cursor-pointer rounded border-[var(--ui-border)] text-[var(--ui-primary)] focus:ring-[var(--ui-primary)]"
                          />
                          <span className="capitalize">{p.action}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </form>
    </FormModal>
  );
}
