//src/shared/api/error.handler.ts
//funcion error.handler: Proporciona utilidades para manejar errores de la API, incluyendo la 
//normalización de errores, extracción de mensajes seguros para el usuario y manejo de errores 
//de validación. Convierte cualquier error en un ApiError con un mensaje seguro para mostrar al usuario.

import axios from "axios";

import type { FieldErrors } from "./api.types";

export class ApiError extends Error {
  readonly status?: number;
  readonly code?: string;
  readonly fieldErrors: FieldErrors;
  /** true cuando el interceptor ya avisó al usuario (evita toasts duplicados) */
  alreadyNotified = false;

  constructor(
    message: string,
    options: { status?: number; code?: string; fieldErrors?: FieldErrors } = {},
  ) {
    super(message);
    this.name = "ApiError";
    this.status = options.status;
    this.code = options.code;
    this.fieldErrors = options.fieldErrors ?? {};
  }
}

export const isApiError = (error: unknown): error is ApiError => error instanceof ApiError;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const DEFAULT_MESSAGE = "Ocurrió un error inesperado. Inténtalo nuevamente.";

const STATUS_MESSAGES: Record<number, string> = {
  400: "La solicitud no es válida.",
  401: "Tu sesión ha caducado. Vuelve a iniciar sesión.",
  403: "No tienes permisos para realizar esta acción.",
  404: "No se encontró el recurso solicitado.",
  409: "La operación entra en conflicto con el estado actual de los datos.",
  422: "Los datos enviados no son válidos.",
  429: "Demasiadas solicitudes. Espera un momento e inténtalo de nuevo.",
};

const SERVER_ERROR_MESSAGE = "El servidor tuvo un problema. Inténtalo más tarde.";

/** Mensajes que nunca deben verse en pantalla (SQL, rutas, stack traces, boilerplate en inglés) */
const TECHNICAL_PATTERNS: RegExp[] = [
  /SQLSTATE/i,
  /Illuminate/i,
  /vendor[\\/]/i,
  /\.php/i,
  /stack trace/i,
  /Undefined (variable|index|array key|property)/i,
  /Call to (undefined|a member)/i,
  /Class ".*" not found/i,
  /Trying to (get|access)/i,
  /The given data was invalid/i,
  /Server Error/i,
];

const isSafeMessage = (message: string): boolean =>
  message.trim().length > 0 && !TECHNICAL_PATTERNS.some((pattern) => pattern.test(message));

function extractFieldErrors(raw: unknown): FieldErrors {
  if (!isRecord(raw)) return {};
  const result: FieldErrors = {};
  for (const [field, value] of Object.entries(raw)) {
    if (Array.isArray(value)) {
      result[field] = value.filter((item): item is string => typeof item === "string");
    } else if (typeof value === "string") {
      result[field] = [value];
    }
  }
  return result;
}

function pickMessage(status: number, serverMessage: string | undefined, fields: FieldErrors): string {
  if (status >= 500) return SERVER_ERROR_MESSAGE;

  if (status === 422) {
    const first = Object.values(fields).flat()[0];
    if (first && isSafeMessage(first)) return first;
  }

  if (serverMessage && isSafeMessage(serverMessage)) return serverMessage;
  return STATUS_MESSAGES[status] ?? DEFAULT_MESSAGE;
}

/** Convierte CUALQUIER error en un ApiError con mensaje seguro para el usuario */
export function normalizeError(error: unknown, fallback: string = DEFAULT_MESSAGE): ApiError {
  if (error instanceof ApiError) return error;

  if (axios.isCancel(error)) {
    return new ApiError("Solicitud cancelada.", { code: "CANCELED" });
  }

  if (axios.isAxiosError(error)) {
    if (!error.response) {
      const timedOut = error.code === "ECONNABORTED" || error.code === "ETIMEDOUT";
      return new ApiError(
        timedOut
          ? "El servidor tardó demasiado en responder. Inténtalo de nuevo."
          : "No se pudo conectar con el servidor. Revisa tu conexión.",
        { code: timedOut ? "TIMEOUT" : "NETWORK" },
      );
    }

    const { status, data } = error.response;
    const body = isRecord(data) ? data : {};
    const fieldErrors = extractFieldErrors(body.errors);
    const serverMessage = typeof body.message === "string" ? body.message : undefined;

    const apiError = new ApiError(pickMessage(status, serverMessage, fieldErrors), {
      status,
      fieldErrors,
    });
    apiError.alreadyNotified = Boolean((error as { alreadyNotified?: boolean }).alreadyNotified);
    return apiError;
  }

  // Error de JS cualquiera: nunca mostramos su mensaje técnico
  return new ApiError(fallback);
}

export const getErrorMessage = (error: unknown, fallback?: string): string =>
  normalizeError(error, fallback).message;
