// src/app/layouts/PosLayout.tsx
//funcion: Layout de pantalla completa (sin sidebar) para el Punto de Venta (Nueva Venta);
//incluye una barra superior mínima con botón de salida, selector de sucursal y menú de usuario,
//y renderiza las rutas hijas mediante Outlet con carga diferida (Suspense).
import { ArrowLeft } from "lucide-react";
import { Suspense } from "react";
import { Link, Outlet } from "react-router-dom";

import { ROUTES } from "@/shared/config/routes.constants";

import { PageFallback } from "../router/PageFallback";

import { BranchSelector } from "./header/BranchSelector";
import { UserMenu } from "./header/UserMenu";

/** Pantalla completa para Nueva Venta: sin sidebar, con barra mínima. Se usa cuando exista pos.newSale. */
export function PosLayout() {
  return (
    <div className="flex h-dvh flex-col bg-app text-content">
      <header className="flex h-12 shrink-0 items-center gap-3 border-b border-line bg-surface px-3">
        <Link
          to={ROUTES.root}
          className="flex items-center gap-1 rounded-control px-2 py-1 text-sm text-muted hover:bg-line/50 hover:text-content"
        >
          <ArrowLeft size={16} /> Salir del POS
        </Link>
        <span className="font-semibold">Punto de Venta</span>
        <div className="ml-auto flex items-center gap-2">
          <BranchSelector />
          <UserMenu />
        </div>
      </header>
      <main className="min-h-0 flex-1 overflow-hidden p-2 md:p-4">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}
