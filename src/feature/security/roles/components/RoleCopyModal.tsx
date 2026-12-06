// src/feature/security/roles/components/RoleCopyModal.tsx
import { zodResolver } from "@hookform/resolvers/zod";
import { Copy } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { FormField } from "@/shared/components/molecules/forms/FormField";
import { FormModal } from "@/shared/components/organisms/FormModal";

import { roleCopySchema, type RoleCopySchemaValues } from "../schemas/role.schema";
import type { Role } from "../types/role.types";

interface RoleCopyModalProps {
  open: boolean;
  role: Role | null;
  onClose: () => void;
  onSubmit: (newName: string) => Promise<unknown>;
  isSubmitting: boolean;
}

export function RoleCopyModal({
  open,
  role,
  onClose,
  onSubmit,
  isSubmitting,
}: RoleCopyModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RoleCopySchemaValues>({
    resolver: zodResolver(roleCopySchema),
    defaultValues: { name: "" },
  });

  useEffect(() => {
    if (open && role) {
      reset({ name: `Copia de ${role.name}` });
    }
  }, [open, role, reset]);

  const handleFormSubmit = async ({ name }: RoleCopySchemaValues) => {
    try {
      await onSubmit(name);
      onClose();
    } catch {
      // Error manejado en hook
    }
  };

  return (
    <FormModal
      open={open}
      title="Duplicar Rol"
      subtitle={`Crea un nuevo rol copiando la configuración de "${role?.name ?? ""}"`}
      onClose={onClose}
      onSubmit={handleSubmit(handleFormSubmit)}
      isLoading={isSubmitting}
      submitLabel="Duplicar rol"
      width={520}
    >
      <form onSubmit={handleSubmit(handleFormSubmit)} noValidate className="flex flex-col gap-4">
        <div className="flex items-start gap-3 p-3 rounded-lg border border-[var(--palette-blue-20)] bg-[var(--palette-blue-20)]/50 text-[var(--ui-text-primary)]">
          <Copy size={18} className="text-[var(--ui-primary)] shrink-0 mt-0.5" />
          <div className="text-xs">
            <p className="font-semibold text-[var(--ui-primary)]">Clonación rápida</p>
            <p className="text-[var(--ui-text-secondary)] mt-0.5">
              El nuevo rol heredará exactamente los{" "}
              <strong>{role?.permissionsCount ?? 0} permisos</strong> asignados a{" "}
              <strong>{role?.name}</strong>.
            </p>
          </div>
        </div>

        <FormField
          id="copy-role-name"
          label="Nombre del nuevo rol"
          required
          error={errors.name?.message}
        >
          <input
            id="copy-role-name"
            type="text"
            placeholder="ej. Supervisor Sucursal Norte"
            autoFocus
            disabled={isSubmitting}
            className="w-full px-3 py-2 rounded-md text-sm border border-[var(--ui-border)] bg-[var(--ui-surface)] text-[var(--ui-text-primary)] outline-none focus:border-[var(--ui-primary)] focus:ring-2 focus:ring-[var(--ui-primary)]/20 transition-all disabled:opacity-60"
            {...register("name")}
          />
        </FormField>
      </form>
    </FormModal>
  );
}
