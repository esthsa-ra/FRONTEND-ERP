//src/app/router/router.config.tsx
//funcion router: Configuración del enrutador de la aplicación utilizando React Router.
import { lazy } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";

import { ROUTES } from "@/shared/config/routes.constants";

import { AppLayout } from "../layouts/AppLayout";
import { AuthLayout } from "../layouts/AuthLayout";

import { AuthGuard } from "./guards/AuthGuard";
import { BranchGuard } from "./guards/BranchGuard";
import { ForbiddenPage } from "./pages/ForbiddenPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { RouterErrorElement } from "./RouterErrorElement";
import { dashboardRoutes } from "./routes/dashboard.routes";
import { inventoryRoutes } from "./routes/inventory.routes";
import { organizationRoutes } from "./routes/organization.routes";
import { peopleRoutes } from "./routes/people.routes";
import { posRoutes } from "./routes/pos.routes";
import { preferencesRoutes } from "./routes/preferences.routes";
import { reportsRoutes } from "./routes/reports.routes";
import { securityRoutes } from "./routes/security.routes";
import { warehousesRoutes } from "./routes/warehouses.routes";

// Excepción deliberada a "solo por index.ts": el router carga cada página como chunk propio
const LoginPage = lazy(() => import("@/feature/auth/pages/LoginPage"));
const SelectBranchPage = lazy(() => import("@/feature/auth/pages/SelectBranchPage"));

export const router = createBrowserRouter([
  {
    errorElement: <RouterErrorElement />,
    children: [
      // Pública
      { element: <AuthLayout />, children: [{ path: ROUTES.login, element: <LoginPage /> }] },

      // Privada: exige sesión
      {
        element: <AuthGuard />,
        children: [
          { element: <AuthLayout />, children: [{ path: ROUTES.selectBranch, element: <SelectBranchPage /> }] },

          // …y sucursal activa
          {
            element: <BranchGuard />,
            children: [
              {
                element: <AppLayout />,
                children: [
                  // TODO Fase 6: redirigir al primer ítem del sidebar que el usuario pueda ver
                  { path: ROUTES.root, element: <Navigate to={ROUTES.dashboard.overview} replace /> },
                  ...dashboardRoutes,
                  ...posRoutes,
                  ...inventoryRoutes,
                  ...warehousesRoutes,
                  ...peopleRoutes,
                  ...organizationRoutes,
                  ...reportsRoutes,
                  ...securityRoutes,
                  ...preferencesRoutes,
                  { path: ROUTES.forbidden, element: <ForbiddenPage /> },
                  { path: "*", element: <NotFoundPage /> },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
]);
