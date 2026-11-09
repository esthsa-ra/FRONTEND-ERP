import { useEffect } from "react";
import { isRouteErrorResponse, useRouteError } from "react-router-dom";

export const RouterErrorElement = () => {
  const error = useRouteError();
  const message =
    error instanceof Error
      ? error.message
      : isRouteErrorResponse(error)
        ? error.statusText
        : String(error);
  const stack = error instanceof Error ? error.stack : undefined;

  useEffect(() => {
    console.error("[React Router] Route error", { message, stack, error });
  }, [error, message, stack]);

  return (
    <main role="alert" style={{ padding: 24 }}>
      <h1>Ocurrió un error en la aplicación</h1>
      <p>{message}</p>
      {stack && <pre style={{ whiteSpace: "pre-wrap" }}>{stack}</pre>}
    </main>
  );
};