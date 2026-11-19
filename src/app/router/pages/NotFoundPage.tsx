//src/app/router/pages/NotFoundPage.tsx
//funcion NotFoundPage: Componente de pantalla de error que muestra un código de error, título,
//  descripción y acciones opcionales. Se utiliza para manejar errores en la aplicación.
//Este componente es específico para el error 404 (Not Found) y se utiliza cuando un usuario
//  intenta acceder a una dirección que no existe o fue movida.
import { Link } from "react-router-dom";

import { ROUTES } from "@/shared/config/routes.constants";

import { ErrorScreen, primaryButton } from "./ErrorScreen";

export function NotFoundPage() {
  return (
    <ErrorScreen
      code="404"
      title="Página no encontrada"
      description="La dirección no existe o fue movida."
      actions={
        <Link to={ROUTES.root} className={primaryButton}>
          Ir al inicio
        </Link>
      }
    />
  );
}
