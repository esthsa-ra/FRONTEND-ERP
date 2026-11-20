//src/feature/auth/components/LoginFooter.tsx
//funcion : Este componente muestra el pie de página en la pantalla de inicio de sesión, incluyendo el nombre de la aplicación,
//el año actual y la versión de la aplicación.
import { APP_NAME } from "@/shared/config/app.constants";

const APP_VERSION = "v1.0.0";

export function LoginFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-8 space-y-1 text-center">
      <p className="text-xs text-text-muted">
        © {year} {APP_NAME}. Todos los derechos reservados.
      </p>
      <p className="text-2xs" style={{ color: "var(--ui-text-quaternary)" }}>
        {APP_VERSION}
      </p>
    </footer>
  );
}