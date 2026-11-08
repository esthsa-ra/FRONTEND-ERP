import type { ReactNode } from "react";

interface ErrorScreenProps {
  code?: string;
  title: string;
  description: string;
  actions?: ReactNode;
}

/** Provisional: se reemplaza por shared/ui/templates/ErrorPageLayout en la Fase 8 */
export function ErrorScreen({ code, title, description, actions }: ErrorScreenProps) {
  return (
    <div className="grid min-h-[60vh] place-items-center p-6">
      <div className="max-w-md text-center">
        {code && <p className="text-5xl font-bold text-accent">{code}</p>}
        <h1 className="mt-3 text-xl font-semibold text-content">{title}</h1>
        <p className="mt-2 text-sm text-muted">{description}</p>
        {actions && <div className="mt-6 flex justify-center gap-3">{actions}</div>}
      </div>
    </div>
  );
}

export const primaryButton =
  "rounded-control bg-accent px-4 py-2 text-on-accent hover:opacity-90";
export const secondaryButton =
  "rounded-control border border-line px-4 py-2 text-content hover:border-accent";
