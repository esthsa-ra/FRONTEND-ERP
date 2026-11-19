//src/app/router/pages/ForbiddenPage.tsx
//funcion ForbiddenPage: Componente de pantalla de error que muestra un código de error, título,
//  descripción y acciones opcionales. Se utiliza para manejar errores en la aplicación.
//Este componente es específico para el error 403 (Forbidden) y se utiliza cuando un usuario
//  intenta acceder a una sección sin los permisos necesarios.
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
