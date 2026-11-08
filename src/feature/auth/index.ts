/**
 * API pública de auth. Es la única feature que todos los módulos pueden importar.
 * Las páginas (LoginPage, SelectBranchPage) NO se exportan aquí: el router las carga en lazy por su ruta.
 */
export { PermissionGate } from "./components/PermissionGate";
export { PERMISSIONS, type KnownPermission } from "./config/permissions.constants";
export { authKeys } from "./hooks/auth.keys";
export { useBranchOptions } from "./hooks/useBranchOptions";
export { useLogout } from "./hooks/useLogout";
export { useSwitchBranch } from "./hooks/useSwitchBranch";
export { useViewer } from "./hooks/useViewer";
export { AccessBlockedPage } from "./pages/AccessBlockedPage";
export { isBlocked, type AccessStatus, type BlockedStatus } from "./utils/access.utils";
export { endSession } from "./utils/end-session";
export type { BranchOption, Viewer, ViewerBranch, ViewerPerson } from "./types/auth.types";
