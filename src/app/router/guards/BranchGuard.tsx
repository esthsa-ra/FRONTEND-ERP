//src/app/router/guards/BranchGuard.tsx
//funcion: Todo el ERP opera dentro de una sucursal: sin sucursal activa → elegir una.
import { Navigate, Outlet } from "react-router-dom";

import { useViewer } from "@/feature/auth";
import { ROUTES } from "@/shared/config/routes.constants";

/** Todo el ERP opera dentro de una sucursal: sin sucursal activa → elegir una. */
export function BranchGuard() {
  const { access } = useViewer();
  if (access === "needs-branch") return <Navigate to={ROUTES.selectBranch} replace />;
  return <Outlet />;
}
