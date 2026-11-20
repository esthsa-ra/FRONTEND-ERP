//src/feature/auth/types/auth.types.ts
//funcion : Este archivo define los tipos de datos utilizados en la gestión de autenticación y autorización del usuario, 
// incluyendo la representación de usuarios, sucursales, roles y permisos. Facilita la tipificación y el manejo de datos 
// relacionados con la autenticación en la aplicación frontend.

/* ════════ Formato del backend (Laravel) — solo lo conocen types y adapters ════════ */

export interface ApiPerson {
  id: number;
  tipo_persona: string;
  tipo_texto: string;
  identificacion_principal: string | null;
  fecha_nacimiento: string | null;
  genero: string | null;
  foto: string | null;
  foto_path: string | null;
  estado: string;
  estado_texto: string;
  nombre: string | null;
  paterno: string | null;
  materno: string | null;
  nombre_completo: string | null;
}

export interface ApiBranch {
  id: number;
  nombre: string;
  codigo: string | null;
  activa: boolean;
  email: string | null;
  descripcion: string | null;
  horario_apertura: string | null;
  horario_cierre: string | null;
  horario_completo: string | null;
  direccion: string | null;
  logo: string | null;
  logo_path: string | null;
}

/** Hoy llegan como string; se tolera { name } por si el backend los enriquece */
export type ApiRole = string | { name?: string; nombre?: string };

export interface ApiMeContext {
  tipo: string;
  business_actual: ApiBranch | null;
  business_ids: number[];
}

export interface ApiMe {
  id: number;
  username: string;
  email: string;
  activo: boolean;
  persona: ApiPerson | null;
  roles: ApiRole[];
  permisos: string[];
  contexto?: ApiMeContext | null;
}

/* ════════ Formato del frontend — lo que usa la UI ════════ */

export interface ViewerPerson {
  id: number;
  type: string;
  typeLabel: string;
  identification: string | null;
  birthDate: string | null;
  gender: string | null;
  photoUrl: string | null;
  status: string;
  statusLabel: string;
  firstName: string | null;
  paternalName: string | null;
  maternalName: string | null;
}

export interface ViewerBranch {
  id: number;
  name: string;
  code: string | null;
  active: boolean;
  email: string | null;
  description: string | null;
  openingTime: string | null;
  closingTime: string | null;
  address: string | null;
  logoUrl: string | null;
}

export interface Viewer {
  id: number;
  username: string;
  email: string;
  active: boolean;
  person: ViewerPerson | null;
  fullName: string;
  avatarUrl: string | null;
  /** Solo nombres. Cuando el backend devuelva {id, name, permissions} cambia solo el adapter */
  roles: string[];
  /** Array (no Set) para que React Query conserve la identidad entre refetch; useViewer arma el Set */
  permissions: string[];
  contextType: string;
  activeBranch: ViewerBranch | null;
  branchIds: number[];
}

export interface BranchOption {
  id: number;
  name: string;
  code: string | null;
  active: boolean;
}

export interface LoginCredentials {
  login: string;
  password: string;
}
