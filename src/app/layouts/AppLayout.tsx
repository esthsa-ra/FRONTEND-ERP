//src/app/layouts/AppLayout.tsx
//funcion: Componente de layout principal de la aplicación. 
// Contiene el header arriba, y debajo el sidebar a la izquierda y el contenido a la derecha.
// El contenido es el único que hace scroll.

import { Suspense } from "react";
import { Outlet } from "react-router-dom";

import { PageFallback } from "../router/PageFallback";

import { Header } from "./header/Header";
import { Sidebar } from "./sidebar/Sidebar";

/** Header arriba; debajo, sidebar + contenido (el contenido es el único que hace scroll). */
export function AppLayout() {
  return (
    <div className="flex h-dvh flex-col bg-background text-foreground">
      <Header />
      <div className="flex min-h-0 flex-1">
        <Sidebar />
        <main id="contenido" className="min-w-0 flex-1 overflow-y-auto p-4 md:p-6">
          <Suspense fallback={<PageFallback />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  );
}