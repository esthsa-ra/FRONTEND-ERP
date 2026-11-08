import { Link } from "react-router-dom";

import { ROUTES } from "@/shared/config/routes.constants";

import { ErrorScreen, primaryButton } from "./ErrorScreen";

export function ForbiddenPage() {
  return (
    <ErrorScreen
      code="403"
      title="Sin acceso"
      description="No tienes permisos para ver esta sección con tu rol y sucursal actuales."
      actions={
        <Link to={ROUTES.root} className={primaryButton}>
          Ir al inicio
        </Link>
      }
    />
  );
}
