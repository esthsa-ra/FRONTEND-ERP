//src/feature/auth/components/LoginHeader.tsx
//funcion : Este componente muestra el encabezado en la pantalla de inicio de sesión, incluyendo el logotipo y un 
// mensaje de bienvenida.
import { APP_NAME } from "@/shared/config/app.constants";

export function LoginHeader() {
  const initial = APP_NAME.trim().charAt(0).toUpperCase();

  return (
    <header className="mb-8 text-center">
      <div className="mb-5 flex justify-center">
        <div className="relative">
          <div
            aria-hidden
            className="absolute inset-0 rounded-xl opacity-70 blur-2xl animate-pulse [animation-duration:5s]"
            style={{ backgroundColor: "var(--ui-primary-soft)" }}
          />
          <div className="relative flex h-12 w-16 items-center justify-center rounded-xl bg-primary shadow-lg">
            <span className="text-2xl font-bold text-primary-contrast">
              {initial}
            </span>
          </div>
        </div>
      </div>

      <h1 className="text-2xl font-bold tracking-tight text-foreground">
        Bienvenido de nuevo
      </h1>
      <p className="mt-1.5 text-sm text-text-muted">
        Inicia sesión en {APP_NAME} para continuar
      </p>
    </header>
  );
}