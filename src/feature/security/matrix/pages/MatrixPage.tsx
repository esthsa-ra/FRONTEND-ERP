// src/feature/security/matrix/pages/MatrixPage.tsx
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  ChevronDown,
  ChevronRight,
  ChevronsDownUp,
  ChevronsUpDown,
  RotateCcw,
  Save,
} from "lucide-react";
import React, { useMemo, useState } from "react";

import { authKeys, PERMISSIONS, useViewer } from "@/feature/auth";
import { usePermissionGroups } from "@/feature/security/permissions";
import { isProtectedRole, useRoleOptions } from "@/feature/security/roles";
import { getErrorMessage } from "@/shared/api/error.handler";
import { Button } from "@/shared/components/atoms/Button";
import { EmptyState } from "@/shared/components/molecules/feedback/EmptyState";
import { ErrorState } from "@/shared/components/molecules/feedback/ErrorState";
import { SearchInput } from "@/shared/components/molecules/forms/SearchInput";
import { PageHeader } from "@/shared/components/organisms/PageHeader";
import { notify } from "@/shared/lib/notify";

import { MatrixCell } from "../components/MatrixCell";
import { MatrixConfirmModal } from "../components/MatrixConfirmModal";
import { MatrixLegend } from "../components/MatrixLegend";
import { useMatrixState } from "../hooks/useMatrixState";
import { matrixService } from "../services/matrix.service";

export default function MatrixPage() {
  const { has } = useViewer();
  const canAssign = has(PERMISSIONS.permisos.asignar);
  const queryClient = useQueryClient();

  const rolesQuery = useRoleOptions();
  const groupsQuery = usePermissionGroups();

  const roles = rolesQuery.data ?? [];
  const groups = groupsQuery.data ?? [];

  const matrix = useMatrixState(roles, groups);

  const [search, setSearch] = useState("");
  const [collapsedModules, setCollapsedModules] = useState<Set<string>>(new Set());
  const [confirmOpen, setConfirmOpen] = useState(false);

  // Filtrado reactivo de grupos y permisos por búsqueda
  const filteredGroups = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return groups;

    return groups
      .map((g) => {
        const matchesModule = g.label.toLowerCase().includes(q) || g.module.toLowerCase().includes(q);
        const matchingPerms = g.permissions.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.action.toLowerCase().includes(q) ||
            p.module.toLowerCase().includes(q),
        );

        if (matchesModule) return g;
        return { ...g, permissions: matchingPerms };
      })
      .filter((g) => g.permissions.length > 0);
  }, [groups, search]);

  const toggleCollapse = (moduleName: string) => {
    setCollapsedModules((prev) => {
      const next = new Set(prev);
      if (next.has(moduleName)) next.delete(moduleName);
      else next.add(moduleName);
      return next;
    });
  };

  const expandAll = () => setCollapsedModules(new Set());
  const collapseAll = () => setCollapsedModules(new Set(groups.map((g) => g.module)));

  // Mutación de guardado masivo
  const saveMutation = useMutation({
    mutationFn: async () => {
      const updates = matrix.modifiedRoles.map((r) => ({
        roleId: r.roleId,
        permissionIds: r.permissionIds as number[],
      }));
      return matrixService.saveBulkMatrixChanges(updates);
    },
    onSuccess: async () => {
      notify.success(
        `Se guardaron correctamente los cambios en ${matrix.modifiedRoles.length} rol(es)`,
      );
      matrix.commitSavedState();
      setConfirmOpen(false);

      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["security", "roles"] }),
        queryClient.invalidateQueries({ queryKey: authKeys.me }),
      ]);
    },
    onError: (error) => {
      notify.error(getErrorMessage(error, "No se pudieron guardar los cambios en la matriz."));
    },
  });

  const isLoading = rolesQuery.isPending || groupsQuery.isPending;
  const isError = rolesQuery.isError || groupsQuery.isError;
  const errorObj = rolesQuery.error ?? groupsQuery.error;

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title="Matriz de Permisos"
        subtitle="Visualiza y compara de forma centralizada qué permisos tiene asignado cada rol en el ERP."
        actions={
          canAssign ? (
            <div className="flex items-center gap-2">
              <Button
                type="default"
                icon={<RotateCcw size={16} />}
                disabled={!matrix.hasChanges || saveMutation.isPending}
                onClick={matrix.discard}
              >
                Descartar
              </Button>
              <Button
                type="primary"
                icon={<Save size={16} />}
                disabled={!matrix.hasChanges || saveMutation.isPending}
                loading={saveMutation.isPending}
                onClick={() => setConfirmOpen(true)}
              >
                Guardar ({matrix.changes.length})
              </Button>
            </div>
          ) : undefined
        }
      />

      {/* Barra de herramientas de la matriz */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 rounded-lg border border-[var(--ui-border)] bg-[var(--ui-surface)]">
        <div className="flex items-center gap-3 flex-1 max-w-md">
          <SearchInput
            value={search}
            onSearchChange={setSearch}
            placeholder="Filtrar permisos o módulos..."
          />
        </div>

        <div className="flex items-center gap-2">
          {matrix.hasChanges && (
            <span className="text-xs font-semibold text-amber-600 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/30">
              {matrix.changes.length} cambio(s) pendiente(s)
            </span>
          )}

          <Button type="default" size="small" icon={<ChevronsUpDown size={14} />} onClick={expandAll}>
            Expandir todo
          </Button>
          <Button type="default" size="small" icon={<ChevronsDownUp size={14} />} onClick={collapseAll}>
            Colapsar todo
          </Button>
        </div>
      </div>

      {/* Estados de carga y error */}
      {isLoading && (
        <div className="p-12 text-center text-xs text-[var(--ui-text-muted)] border border-[var(--ui-border)] rounded-lg bg-[var(--ui-surface)]">
          Cargando configuración de roles y catálogo de permisos...
        </div>
      )}

      {isError && (
        <ErrorState
          title="Error al cargar la matriz de permisos"
          message={getErrorMessage(errorObj)}
          onRetry={() => {
            void rolesQuery.refetch();
            void groupsQuery.refetch();
          }}
        />
      )}

      {!isLoading && !isError && (roles.length === 0 || groups.length === 0) && (
        <EmptyState
          title="Sin datos para la matriz"
          description="Asegúrate de tener al menos un rol y permisos registrados en el sistema."
        />
      )}

      {/* TABLA BIDIMENSIONAL INTERACTIVA */}
      {!isLoading && !isError && roles.length > 0 && groups.length > 0 && (
        <div className="border border-[var(--ui-border)] rounded-lg bg-[var(--ui-surface)] overflow-hidden shadow-xs">
          <div className="overflow-x-auto max-h-[70vh]">
            <table className="w-full border-collapse text-left text-xs">
              {/* CABECERA: ROLES EN COLUMNAS */}
              <thead className="bg-[var(--ui-surface-hover)] sticky top-0 z-20 border-b border-[var(--ui-border)]">
                <tr>
                  <th className="p-3 font-semibold text-[var(--ui-text-primary)] w-72 min-w-64 sticky left-0 z-30 bg-[var(--ui-surface-hover)] border-r border-[var(--ui-border)] shadow-xs">
                    Módulo / Capacidad
                  </th>
                  {roles.map((role) => {
                    const locked = isProtectedRole(role);
                    return (
                      <th
                        key={role.id}
                        className="p-3 text-center font-semibold text-[var(--ui-text-primary)] min-w-36 max-w-44 border-r border-[var(--ui-border)] last:border-r-0"
                      >
                        <div className="flex flex-col items-center gap-1">
                          <span className="truncate max-w-full font-medium" title={role.name}>
                            {role.name}
                          </span>
                          <span className="text-[10px] text-[var(--ui-text-muted)] font-normal">
                            {role.usersCount} usuarios
                          </span>
                          {locked && (
                            <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-500/15 text-amber-700 border border-amber-500/30 font-medium">
                              Protegido
                            </span>
                          )}
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>

              {/* CUERPO: MÓDULOS Y PERMISOS EN FILAS */}
              <tbody className="divide-y divide-[var(--ui-border)]">
                {filteredGroups.map((group) => {
                  const isCollapsed = collapsedModules.has(group.module);
                  const groupPermIds = group.permissions.map((p) => p.id);

                  return (
                    <React.Fragment key={group.module}>
                      {/* FILA DE AGRUPACIÓN POR MÓDULO */}
                      <tr className="bg-[var(--ui-surface-subtle)] font-medium text-[var(--ui-text-primary)]">
                        <td className="p-2.5 sticky left-0 z-10 bg-[var(--ui-surface-subtle)] border-r border-[var(--ui-border)]">
                          <button
                            type="button"
                            onClick={() => toggleCollapse(group.module)}
                            className="flex items-center gap-2 text-xs font-semibold text-[var(--ui-primary)] hover:underline cursor-pointer"
                          >
                            {isCollapsed ? <ChevronRight size={15} /> : <ChevronDown size={15} />}
                            <span className="capitalize">Módulo {group.label}</span>
                            <span className="text-[10px] text-[var(--ui-text-muted)] font-normal">
                              ({group.permissions.length})
                            </span>
                          </button>
                        </td>

                        {/* TOGGLE RÁPIDO DE MÓDULO POR ROL */}
                        {roles.map((role) => {
                          const locked = isProtectedRole(role);
                          const activeInGroup = groupPermIds.filter((pid) =>
                            matrix.isAssigned(role.id, pid),
                          );
                          const allChecked =
                            groupPermIds.length > 0 && activeInGroup.length === groupPermIds.length;
                          const someChecked = activeInGroup.length > 0 && !allChecked;

                          return (
                            <td
                              key={`mod-${group.module}-role-${role.id}`}
                              className="p-2 text-center border-r border-[var(--ui-border)] last:border-r-0"
                            >
                              {canAssign && !locked ? (
                                <button
                                  type="button"
                                  onClick={() => matrix.toggleModuleForRole(role.id, groupPermIds)}
                                  title={`Alternar todos los permisos de ${group.label} para ${role.name}`}
                                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--ui-text-secondary)] hover:text-[var(--ui-primary)] cursor-pointer"
                                >
                                  <input
                                    type="checkbox"
                                    checked={allChecked}
                                    ref={(el) => {
                                      if (el) el.indeterminate = someChecked;
                                    }}
                                    onChange={() => matrix.toggleModuleForRole(role.id, groupPermIds)}
                                    className="cursor-pointer rounded border-[var(--ui-border)] text-[var(--ui-primary)]"
                                  />
                                  <span className="text-[10px] text-[var(--ui-text-muted)]">
                                    {activeInGroup.length}/{groupPermIds.length}
                                  </span>
                                </button>
                              ) : (
                                <span className="text-[10px] text-[var(--ui-text-muted)]">
                                  {activeInGroup.length}/{groupPermIds.length}
                                </span>
                              )}
                            </td>
                          );
                        })}
                      </tr>

                      {/* FILAS INDIVIDUALES DE PERMISOS */}
                      {!isCollapsed &&
                        group.permissions.map((perm) => (
                          <tr
                            key={perm.id}
                            className="hover:bg-[var(--ui-surface-hover)] transition-colors"
                          >
                            {/* Celda del permiso: fija a la izquierda */}
                            <td className="p-2.5 sticky left-0 z-10 bg-[var(--ui-surface)] hover:bg-[var(--ui-surface-hover)] border-r border-[var(--ui-border)] flex items-center justify-between gap-2 shadow-xs">
                              <span className="font-mono text-xs text-[var(--ui-text-primary)]">
                                {perm.name}
                              </span>
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--ui-border)] text-[var(--ui-text-secondary)] capitalize shrink-0 font-medium">
                                {perm.action}
                              </span>
                            </td>

                            {/* Celdas de intersección (Checkbox por cada rol) */}
                            {roles.map((role) => {
                              const locked = isProtectedRole(role);
                              const assigned = matrix.isAssigned(role.id, perm.id);
                              const added = matrix.isAdded(role.id, perm.id);
                              const removed = matrix.isRemoved(role.id, perm.id);

                              return (
                                <td
                                  key={`perm-${perm.id}-role-${role.id}`}
                                  className={`p-2 text-center border-r border-[var(--ui-border)] last:border-r-0 ${
                                    added
                                      ? "bg-emerald-500/5"
                                      : removed
                                        ? "bg-rose-500/5"
                                        : ""
                                  }`}
                                >
                                  <MatrixCell
                                    assigned={assigned}
                                    isAdded={added}
                                    isRemoved={removed}
                                    disabled={!canAssign || locked}
                                    onChange={() => matrix.togglePermission(role.id, perm.id)}
                                    ariaLabel={`${assigned ? "Quitar" : "Asignar"} ${perm.name} a ${role.name}`}
                                  />
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Leyenda explicativa al pie */}
      <MatrixLegend />

      {/* Modal de confirmación previa a guardar */}
      <MatrixConfirmModal
        open={confirmOpen}
        changes={matrix.changes}
        isLoading={saveMutation.isPending}
        onConfirm={() => saveMutation.mutate()}
        onClose={() => setConfirmOpen(false)}
      />
    </div>
  );
}
