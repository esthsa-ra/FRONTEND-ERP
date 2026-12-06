// src/feature/security/matrix/types/matrix.types.ts
export interface MatrixChange {
  roleId: number;
  roleName: string;
  permissionId: number;
  permissionName: string;
  action: "add" | "remove";
}

/** Mapa en memoria de roleId -> Set<permissionId> */
export type MatrixState = Map<number, Set<number>>;

export interface MatrixSummary {
  totalRoles: number;
  totalPermissions: number;
  totalAssignments: number;
  pendingChangesCount: number;
}
