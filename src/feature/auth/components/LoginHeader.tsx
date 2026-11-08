import { APP_NAME } from "@/shared/config/app.constants";

export function LoginHeader() {
  return (
    <header className="mb-8 text-center">
      <h1 className="text-2xl font-semibold text-content">{APP_NAME}</h1>
      <p className="mt-1 text-sm text-muted">Inicia sesión para continuar</p>
    </header>
  );
}
