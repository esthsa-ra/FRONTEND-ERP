//src/app/router/RouterErrorElement.tsx
//funcion RouterErrorElement: Componente que maneja los errores de enrutamiento en la aplicación. 
//Muestra un mensaje de error adecuado según el tipo de error (por ejemplo, error de chunk, 404, 
//y proporciona acciones para recargar la página o ir al inicio.
import { isRouteErrorResponse, useRouteError } from "react-router-dom";

import { ErrorScreen, primaryButton, secondaryButton } from "./pages/ErrorScreen";

// Pasa cuando se despliega una versión nueva y el navegador pide un chunk que ya no existe
const CHUNK_ERROR = /dynamically imported module|Importing a module script failed|Loading chunk/i;

export function RouterErrorElement() {
  const error = useRouteError();

  const isChunkError = error instanceof Error && CHUNK_ERROR.test(error.message);
  const status = isRouteErrorResponse(error) ? error.status : undefined;

  const title = isChunkError ? "Hay una versión nueva" : status === 404 ? "Página no encontrada" : "Algo salió mal";
  const description = isChunkError
    ? "Recarga la página para cargar la última versión del sistema."
    : "Ocurrió un error inesperado al mostrar esta pantalla.";

  return (
    <ErrorScreen
      code={status ? String(status) : undefined}
      title={title}
      description={description}
      actions={
        <>
          <button className={primaryButton} onClick={() => window.location.reload()}>
            Recargar
          </button>
          <button className={secondaryButton} onClick={() => window.location.assign("/")}>
            Ir al inicio
          </button>
        </>
      }
    />
  );
}
