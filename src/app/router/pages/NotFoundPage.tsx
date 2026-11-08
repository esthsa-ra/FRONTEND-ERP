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
