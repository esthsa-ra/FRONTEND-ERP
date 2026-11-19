//src/shared/api/api.types.ts
//funcion api.types: Define los tipos y estructuras de datos utilizados en las solicitudes y respuestas 
//de la API, incluyendo parámetros de solicitud, envoltorios de respuesta, paginación y manejo de errores.

export type RequestParamValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | Array<string | number>;

export type RequestParams = Record<string, RequestParamValue>;

/** Formato estándar del backend Laravel: { success, message, data } */
export interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface PaginationMeta {
  page: number;
  perPage: number;
  total: number;
  lastPage: number;
}

export interface PaginatedResponse<T> {
  items: T[];
  meta: PaginationMeta;
}

/** Errores de validación (422): { campo: ["mensaje", ...] } */
export type FieldErrors = Record<string, string[]>;

export interface RequestOptions {
  signal?: AbortSignal;
  /** true = no adjuntar token ni tratar el 401 como sesión caducada (ej. login) */
  skipAuthHandling?: boolean;
}
