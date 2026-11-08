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

// Markup provisional con tokens: se sustituye por tus átomos (Input/Button/FormField) al terminar la Fase 8
const inputClass =
  "w-full rounded-control border border-line bg-app px-3 py-2 text-content outline-none transition-colors placeholder:text-muted focus:border-accent";
const errorClass = "mt-1 text-xs text-red-600";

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
        <p role="alert" className="rounded-control border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-600">
          {errorMessage}
        </p>
      )}

      <div>
        <label htmlFor="login" className="mb-1 block text-sm font-medium text-content">
          Usuario o correo
        </label>
        <input
          id="login"
          type="text"
          autoComplete="username"
          autoFocus
          aria-invalid={Boolean(errors.login)}
          className={inputClass}
          {...register("login")}
        />
        {errors.login && <p className={errorClass}>{errors.login.message}</p>}
      </div>

      <div>
        <label htmlFor="password" className="mb-1 block text-sm font-medium text-content">
          Contraseña
        </label>
        <div className="relative">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            aria-invalid={Boolean(errors.password)}
            className={`${inputClass} pr-10`}
            {...register("password")}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
            className="absolute inset-y-0 right-0 grid w-10 place-items-center text-muted hover:text-content"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {errors.password && <p className={errorClass}>{errors.password.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="flex w-full items-center justify-center gap-2 rounded-control bg-accent px-4 py-2 font-medium text-on-accent transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending && <Loader2 size={16} className="animate-spin" />}
        {isPending ? "Ingresando…" : "Ingresar"}
      </button>
    </form>
  );
}
