//src/app/router/routes/people.routes.tsx
//funcion peopleRoutes: Define las rutas del módulo de Personas en la aplicación. 
//Cada ruta está protegida por permisos y muestra un marcador de posición indicando que 
//la funcionalidad aún no está disponible.
import type { RouteObject } from "react-router-dom";

import { PERMISSIONS } from "@/feature/auth";
import { ROUTES } from "@/shared/config/routes.constants";

import { guarded } from "../guarded";
import { placeholder } from "../placeholder";

const P = PERMISSIONS;

// Pendiente de backend: people.suppliers (sin permiso ni endpoint).
export const peopleRoutes: RouteObject[] = [
  { path: ROUTES.people.persons, element: guarded(P.personas.ver, placeholder("Personas")) },
  { path: ROUTES.people.personDetail, element: guarded(P.personas.ver, placeholder("Detalle de Persona")) },
  { path: ROUTES.people.customers, element: guarded(P.clientes.ver, placeholder("Clientes")) },
  { path: ROUTES.people.contacts, element: guarded(P.contactos.ver, placeholder("Contactos")) },
  { path: ROUTES.people.addresses, element: guarded(P.domicilios.ver, placeholder("Domicilios")) },
  { path: ROUTES.people.files, element: guarded(P.archivos.ver, placeholder("Archivos")) },
];
