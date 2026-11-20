//src/feature/auth/adapters/auth.adapter.ts
//funcion : Este archivo contiene funciones para adaptar los datos de la API a los tipos internos de la aplicación, 
// específicamente para la autenticación y gestión de usuarios y sucursales.
import { ApiError } from "@/shared/api/error.handler";
import { resolveFileUrl } from "@/shared/lib/file-url.utils";

import type {
  ApiBranch,
  ApiMe,
  ApiPerson,
  ApiRole,
  BranchOption,
  LoginCredentials,
  Viewer,
  ViewerBranch,
  ViewerPerson,
} from "../types/auth.types";

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const text = (value: unknown): string | null =>
  typeof value === "string" && value.trim() !== "" ? value.trim() : null;

function readToken(value: unknown): string | null {
  if (typeof value === "string") return text(value);
  return isRecord(value) ? text(value.plainTextToken) : null;
}

/* ── Request ── */

/** SUPUESTO: el campo se llama "login". Si tu LoginRequest espera otro nombre, se cambia aquí. */
export function buildLoginPayload({ login, password }: LoginCredentials) {
  return { login, password };
}

/** SUPUESTO: el id de sucursal viaja como "sucursal_id". */
export function buildSwitchBranchPayload(branchId: number) {
  return { sucursal_id: branchId };
}

/* ── Response ── */

/** Acepta el token directo o el objeto NewAccessToken de Sanctum (ya sin el sobre de la API). */
export function adaptLoginToken(raw: unknown): string {
  if (isRecord(raw)) {
    const token =
      readToken(raw.token) ?? readToken(raw.access_token) ?? readToken(raw.plainTextToken);
    if (token) return token;
  }
  throw new ApiError("La respuesta del servidor no incluyó una sesión válida.");
}

function adaptPerson(person: ApiPerson): ViewerPerson {
  return {
    id: person.id,
    type: person.tipo_persona,
    typeLabel: person.tipo_texto,
    identification: person.identificacion_principal,
    birthDate: person.fecha_nacimiento,
    gender: person.genero,
    photoUrl: resolveFileUrl(person.foto_path ?? person.foto),
    status: person.estado,
    statusLabel: person.estado_texto,
    firstName: person.nombre,
    paternalName: person.paterno,
    maternalName: person.materno,
  };
}

/** nombre_completo llega null: se arma con nombre + paterno + materno */
function buildFullName(person: ApiPerson | null, fallback: string): string {
  const parts = [person?.nombre, person?.paterno, person?.materno]
    .map((part) => part?.trim())
    .filter((part): part is string => Boolean(part));
  return parts.length > 0 ? parts.join(" ") : (text(person?.nombre_completo) ?? fallback);
}

function adaptBranch(branch: ApiBranch): ViewerBranch {
  return {
    id: branch.id,
    name: branch.nombre,
    code: branch.codigo,
    active: branch.activa,
    email: branch.email,
    description: branch.descripcion,
    openingTime: branch.horario_apertura,
    closingTime: branch.horario_cierre,
    address: branch.direccion,
    logoUrl: resolveFileUrl(branch.logo_path ?? branch.logo),
  };
}

const roleName = (role: ApiRole): string | null =>
  typeof role === "string" ? text(role) : (text(role.name) ?? text(role.nombre));

/** /auth/me → Viewer. Tolera contexto ausente, sucursal activa nula y tipos de contexto distintos de "business". */
export function adaptViewer(dto: ApiMe): Viewer {
  const context = dto.contexto ?? null;
  const person = dto.persona ?? null;

  return {
    id: dto.id,
    username: dto.username,
    email: dto.email,
    active: dto.activo,
    person: person ? adaptPerson(person) : null,
    fullName: buildFullName(person, dto.username),
    avatarUrl: resolveFileUrl(person?.foto_path ?? person?.foto),
    roles: (dto.roles ?? []).map(roleName).filter((r): r is string => r !== null),
    permissions: [...new Set(dto.permisos ?? [])],
    contextType: context?.tipo ?? "unknown",
    activeBranch: context?.business_actual ? adaptBranch(context.business_actual) : null,
    branchIds: context?.business_ids ?? [],
  };
}

/** /sucursales/selector → [{ id, name, code, active }]. SUPUESTO: campos nombre/codigo/activa. */
export function adaptBranchOptions(raw: unknown): BranchOption[] {
  const list = Array.isArray(raw) ? raw : isRecord(raw) && Array.isArray(raw.data) ? raw.data : [];

  return list.flatMap((item): BranchOption[] => {
    if (!isRecord(item)) return [];
    const id = Number(item.id);
    if (!Number.isFinite(id)) return [];
    return [
      {
        id,
        name: text(item.nombre) ?? text(item.name) ?? `Sucursal ${id}`,
        code: text(item.codigo) ?? text(item.code),
        active: item.activa !== false && item.active !== false,
      },
    ];
  });
}
