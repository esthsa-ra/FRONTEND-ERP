//src/feature/auth/components/LoginForm.tsx
//funcion : Este componente representa el formulario de inicio de sesión, manejando la entrada del usuario y la validación de
//los datos.
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { loginSchema, type LoginFormValues } from "../schemas/login.schema";

interface LoginFormProps {
  onSubmit: (values: LoginFormValues) => void;
  isPending: boolean;
  errorMessage?: string | null;
}

function inputClass(hasError: boolean) {
  return [
    "h-control-lg w-full rounded-md border bg-surface px-3.5 text-base text-foreground",
    "placeholder:text-text-muted outline-none transition-all",
    "focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60",
    hasError
      ? "border-danger focus:border-danger focus:ring-danger/20"
      : "border-border focus:border-primary focus:ring-primary-soft",
  ].join(" ");
}

export function LoginForm({ onSubmit, isPending, errorMessage }: LoginFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { login: "", password: "" },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      {errorMessage && (
        <div
          role="alert"
          className="rounded-md border px-3.5 py-2.5 text-sm"
          style={{
            borderColor: "color-mix(in srgb, var(--ui-danger) 40%, transparent)",
            backgroundColor: "color-mix(in srgb, var(--ui-danger) 10%, transparent)",
            color: "var(--ui-danger)",
          }}
        >
          {errorMessage}
        </div>
      )}

      <div>
        <label htmlFor="login" className="mb-1.5 block text-sm font-medium text-foreground">
          Usuario o correo
        </label>
        <input
          id="login"
          type="text"
          autoComplete="username"
          autoFocus
          placeholder="tu.usuario@empresa.com"
          aria-invalid={Boolean(errors.login)}
          disabled={isPending}
          className={inputClass(Boolean(errors.login))}
          {...register("login")}
        />
        {errors.login && (
          <p className="mt-1.5 text-xs" style={{ color: "var(--ui-danger)" }}>
            {errors.login.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-foreground">
          Contraseña
        </label>
        <div className="relative">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="••••••••"
            aria-invalid={Boolean(errors.password)}
            disabled={isPending}
            className={`${inputClass(Boolean(errors.password))} pr-11`}
            {...register("password")}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
            tabIndex={-1}
            className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-r-md text-text-muted transition-colors hover:text-foreground"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {errors.password && (
          <p className="mt-1.5 text-xs" style={{ color: "var(--ui-danger)" }}>
            {errors.password.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="mt-2 flex h-control-lg w-full items-center justify-center gap-2 rounded-md bg-primary px-4 text-base font-semibold text-primary-contrast shadow-sm transition-all hover:shadow-md hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary-soft disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending && <Loader2 size={16} className="animate-spin" />}
        {isPending ? "Ingresando…" : "Iniciar sesión"}
      </button>
    </form>
  );
}