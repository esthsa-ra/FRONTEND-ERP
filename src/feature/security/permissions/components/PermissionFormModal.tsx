// src/feature/security/permissions/components/PermissionFormModal.tsx
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { FormField } from "@/shared/components/molecules/forms/FormField";
import { FormModal } from "@/shared/components/organisms/FormModal";

import { permissionSchema, type PermissionFormValues } from "../schemas/permission.schema";

interface PermissionFormModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (values: PermissionFormValues) => Promise<unknown>;
  isSubmitting: boolean;
}

export function PermissionFormModal({
  open,
  onClose,
  onSubmit,
  isSubmitting,
}: PermissionFormModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PermissionFormValues>({
    resolver: zodResolver(permissionSchema),
    defaultValues: { name: "", guard_name: "api" },
  });

  useEffect(() => {
    if (open) {
      reset({ name: "", guard_name: "api" });
    }
  }, [open, reset]);

  const handleFormSubmit = async (values: PermissionFormValues) => {
    try {
      await onSubmit(values);
      onClose();
    } catch {
      // Error manejado en el hook de mutación
    }
  };

  return (
    <FormModal
      open={open}
      title="Nuevo Permiso"
      subtitle="Crea un nuevo permiso con nomenclatura modulo.accion"
      onClose={onClose}
      onSubmit={() => void handleSubmit(handleFormSubmit)()}
      isLoading={isSubmitting}
      submitLabel="Crear permiso"
      width={520}
    >
      <form onSubmit={(e) => { e.preventDefault(); void handleSubmit(handleFormSubmit)(); }} noValidate className="flex flex-col gap-4">
        <FormField
          id="perm-name"
          label="Código del permiso"
          required
          error={errors.name?.message}
          hint="Formato requerido: modulo.accion en minúsculas (ej. productos.ver, clientes.crear)"
        >
          <input
            id="perm-name"
            type="text"
            placeholder="ej. inventario.ajustes"
            autoFocus
            disabled={isSubmitting}
            className="w-full px-3 py-2 rounded-md text-sm border border-[var(--ui-border)] bg-[var(--ui-surface)] text-[var(--ui-text-primary)] outline-none focus:border-[var(--ui-primary)] focus:ring-2 focus:ring-[var(--ui-primary)]/20 transition-all disabled:opacity-60"
            {...register("name")}
          />
        </FormField>

        <FormField
          id="perm-guard"
          label="Guard"
          hint="Controlador de autenticación (generalmente 'api')"
        >
          <select
            id="perm-guard"
            disabled={isSubmitting}
            className="w-full px-3 py-2 rounded-md text-sm border border-[var(--ui-border)] bg-[var(--ui-surface)] text-[var(--ui-text-primary)] outline-none focus:border-[var(--ui-primary)] focus:ring-2 focus:ring-[var(--ui-primary)]/20 transition-all disabled:opacity-60"
            {...register("guard_name")}
          >
            <option value="api">api (Recomendado)</option>
            <option value="web">web</option>
          </select>
        </FormField>
      </form>
    </FormModal>
  );
}
