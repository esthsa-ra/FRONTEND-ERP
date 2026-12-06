// src/feature/security/matrix/hooks/useMatrixState.ts
import { useCallback, useEffect, useMemo, useState } from "react";

import type { PermissionGroup } from "@/feature/security/permissions";
import type { Role } from "@/feature/security/roles";

import type { MatrixChange, MatrixState } from "../types/matrix.types";

export function useMatrixState(roles: Role[], groups: PermissionGroup[]) {
  const [matrixState, setMatrixState] = useState<MatrixState>(new Map());
  const [originalState, setOriginalState] = useState<MatrixState>(new Map());
  const [isInitialized, setIsInitialized] = useState(false);

  // Inicializa el borrador a partir de los roles cargados
  useEffect(() => {
    if (roles.length === 0) return;

    const initial: MatrixState = new Map();
    roles.forEach((role) => {
      initial.set(role.id, new Set(role.permissionIds));
    });

    setMatrixState(initial);
    setOriginalState(new Map([...initial].map(([k, v]) => [k, new Set(v)])));
    setIsInitialized(true);
  }, [roles]);

  // Mapa de id de permiso a objeto para resolver nombres rápidamente
  const permissionMap = useMemo(() => {
    const map = new Map<number, string>();
    groups.forEach((g) => {
      g.permissions.forEach((p) => {
        map.set(p.id, p.name);
      });
    });
    return map;
  }, [groups]);

  // Alternar un único permiso para un rol
  const togglePermission = useCallback((roleId: number, permissionId: number) => {
    setMatrixState((prev) => {
      const next = new Map([...prev].map(([k, v]) => [k, new Set(v)]));
      const perms = next.get(roleId) ?? new Set<number>();
      if (perms.has(permissionId)) {
        perms.delete(permissionId);
      } else {
        perms.add(permissionId);
      }
      next.set(roleId, perms);
      return next;
    });
  }, []);

  // Alternar todos los permisos de un módulo para un rol
  const toggleModuleForRole = useCallback((roleId: number, permissionIds: number[]) => {
    setMatrixState((prev) => {
      const next = new Map([...prev].map(([k, v]) => [k, new Set(v)]));
      const perms = next.get(roleId) ?? new Set<number>();
      const allSelected = permissionIds.every((id) => perms.has(id));

      if (allSelected) {
        permissionIds.forEach((id) => perms.delete(id));
      } else {
        permissionIds.forEach((id) => perms.add(id));
      }

      next.set(roleId, perms);
      return next;
    });
  }, []);

  // Cálculo de diferencias respecto al estado original
  const changes = useMemo<MatrixChange[]>(() => {
    if (!isInitialized) return [];

    const list: MatrixChange[] = [];

    roles.forEach((role) => {
      const current = matrixState.get(role.id) ?? new Set();
      const original = originalState.get(role.id) ?? new Set();

      // Agregados
      current.forEach((pid) => {
        if (!original.has(pid)) {
          list.push({
            roleId: role.id,
            roleName: role.name,
            permissionId: pid,
            permissionName: permissionMap.get(pid) ?? String(pid),
            action: "add",
          });
        }
      });

      // Eliminados
      original.forEach((pid) => {
        if (!current.has(pid)) {
          list.push({
            roleId: role.id,
            roleName: role.name,
            permissionId: pid,
            permissionName: permissionMap.get(pid) ?? String(pid),
            action: "remove",
          });
        }
      });
    });

    return list;
  }, [roles, matrixState, originalState, isInitialized, permissionMap]);

  // Lista de roles que tuvieron al menos un cambio
  const modifiedRoles = useMemo(() => {
    const affectedIds = new Set(changes.map((c) => c.roleId));
    return roles
      .filter((r) => affectedIds.has(r.id))
      .map((r) => ({
        roleId: r.id,
        roleName: r.name,
        permissionIds: Array.from(matrixState.get(r.id) ?? new Set()),
      }));
  }, [changes, roles, matrixState]);

  const isAssigned = useCallback(
    (roleId: number, permissionId: number) => {
      return matrixState.get(roleId)?.has(permissionId) ?? false;
    },
    [matrixState],
  );

  const isOriginal = useCallback(
    (roleId: number, permissionId: number) => {
      return originalState.get(roleId)?.has(permissionId) ?? false;
    },
    [originalState],
  );

  const isAdded = useCallback(
    (roleId: number, permissionId: number) => {
      return isAssigned(roleId, permissionId) && !isOriginal(roleId, permissionId);
    },
    [isAssigned, isOriginal],
  );

  const isRemoved = useCallback(
    (roleId: number, permissionId: number) => {
      return !isAssigned(roleId, permissionId) && isOriginal(roleId, permissionId);
    },
    [isAssigned, isOriginal],
  );

  const discard = useCallback(() => {
    setMatrixState(new Map([...originalState].map(([k, v]) => [k, new Set(v)])));
  }, [originalState]);

  const commitSavedState = useCallback(() => {
    setOriginalState(new Map([...matrixState].map(([k, v]) => [k, new Set(v)])));
  }, [matrixState]);

  return {
    isInitialized,
    changes,
    hasChanges: changes.length > 0,
    modifiedRoles,
    isAssigned,
    isAdded,
    isRemoved,
    togglePermission,
    toggleModuleForRole,
    discard,
    commitSavedState,
  };
}
