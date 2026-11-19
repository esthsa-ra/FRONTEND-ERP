//src/shared/api/http.service.ts
//funcion http.service: Proporciona un servicio HTTP que utiliza Axios para realizar solicitudes 
//a la API. Incluye métodos para realizar solicitudes GET, POST, PUT, PATCH y DELETE, así como 
//métodos para manejar respuestas paginadas, subir archivos y descargar archivos. Normaliza las 
//respuestas y errores de la API para un manejo consistente en toda la aplicación.

import axios, { type AxiosRequestConfig } from "axios";

import type {
  PaginatedResponse,
  PaginationMeta,
  RequestOptions,
  RequestParams,
} from "./api.types";
import { normalizeError } from "./error.handler";
import { apiClient } from "./http-client";

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const toNumber = (value: unknown, fallback: number): number => {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "" && !Number.isNaN(Number(value))) {
    return Number(value);
  }
  return fallback;
};

/** Quita undefined / null / "" para no enviar filtros vacíos */
function cleanParams(params?: RequestParams): RequestParams | undefined {
  if (!params) return undefined;
  const entries = Object.entries(params).filter(
    ([, value]) => value !== undefined && value !== null && value !== "",
  );
  return Object.fromEntries(entries);
}

/** { success, message, data } → data. Si la respuesta no trae sobre, se devuelve tal cual */
function unwrap<T>(body: unknown): T {
  if (isRecord(body) && typeof body.success === "boolean" && "data" in body) {
    return body.data as T;
  }
  return body as T;
}

function buildPage<T>(items: T[], source: Record<string, unknown>): PaginatedResponse<T> {
  const total = toNumber(source.total, items.length);
  const perPage = toNumber(source.per_page ?? source.perPage, items.length || 10);
  const meta: PaginationMeta = {
    page: toNumber(source.current_page ?? source.page, 1),
    perPage,
    total,
    lastPage: toNumber(source.last_page ?? source.lastPage, Math.max(1, Math.ceil(total / perPage))),
  };
  return { items, meta };
}

/** Soporta: array simple, { data: [], meta }, { data: [], current_page... } y { data: { data: [], ... } } */
function normalizePaginated<T>(body: unknown): PaginatedResponse<T> {
  if (Array.isArray(body)) {
    return buildPage<T>(body as T[], {});
  }

  const root = isRecord(body) ? body : {};
  const container = isRecord(root.data) ? root.data : root;

  const rawItems = Array.isArray(container.data)
    ? container.data
    : Array.isArray(container.items)
      ? container.items
      : [];

  const metaSource = isRecord(container.meta)
    ? container.meta
    : isRecord(root.meta)
      ? root.meta
      : container;

  return buildPage<T>(rawItems as T[], metaSource);
}

async function parseBlobError(error: unknown): Promise<unknown> {
  if (axios.isAxiosError(error) && error.response?.data instanceof Blob) {
    try {
      error.response.data = JSON.parse(await error.response.data.text());
    } catch {
      /* el cuerpo no era JSON: se deja como está */
    }
  }
  return error;
}

async function request<T>(config: AxiosRequestConfig): Promise<T> {
  try {
    const response = await apiClient.request<unknown>(config);
    return unwrap<T>(response.data);
  } catch (error) {
    throw normalizeError(error);
  }
}

export const httpService = {
  get: <T>(url: string, params?: RequestParams, options?: RequestOptions) =>
    request<T>({ method: "GET", url, params: cleanParams(params), ...options }),

  post: <T>(url: string, data?: unknown, options?: RequestOptions) =>
    request<T>({ method: "POST", url, data, ...options }),

  put: <T>(url: string, data?: unknown, options?: RequestOptions) =>
    request<T>({ method: "PUT", url, data, ...options }),

  patch: <T>(url: string, data?: unknown, options?: RequestOptions) =>
    request<T>({ method: "PATCH", url, data, ...options }),

  delete: <T>(url: string, data?: unknown, options?: RequestOptions) =>
    request<T>({ method: "DELETE", url, data, ...options }),

  async getPaginated<T>(
    url: string,
    params?: RequestParams,
    options?: RequestOptions,
  ): Promise<PaginatedResponse<T>> {
    try {
      const response = await apiClient.get<unknown>(url, { params: cleanParams(params), ...options });
      return normalizePaginated<T>(response.data);
    } catch (error) {
      throw normalizeError(error);
    }
  },

  /** FormData con progreso. Para PUT con archivos en Laravel: POST + campo "_method=PUT" */
  upload: <T>(url: string, formData: FormData, onProgress?: (percent: number) => void) =>
    request<T>({
      method: "POST",
      url,
      data: formData,
      onUploadProgress: (event) => {
        if (onProgress && event.total) onProgress(Math.round((event.loaded / event.total) * 100));
      },
    }),

  /** Devuelve el Blob y el Content-Disposition (para sacar el nombre con getFilenameFromDisposition) */
  async download(
    url: string,
    params?: RequestParams,
    options?: RequestOptions,
  ): Promise<{ blob: Blob; disposition: string | null }> {
    try {
      const response = await apiClient.get<Blob>(url, {
        params: cleanParams(params),
        responseType: "blob",
        ...options,
      });
      const disposition = (response.headers["content-disposition"] as string | undefined) ?? null;
      return { blob: response.data, disposition };
    } catch (error) {
      throw normalizeError(await parseBlobError(error));
    }
  },
};
