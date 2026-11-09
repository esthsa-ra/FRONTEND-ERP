// src/shared/components/feedback/EntityStatusPanel.tsx
//
// Right-side status panel for entity detail pages.
// Matches reference design: "ESTADO ACTUAL" header with cyan icon,
// activity card with cyan time badge, creation card with cyan date badge,
// separate "RECORD METADATA" card below.
// All data passed via props — no module-specific logic.

import { memo } from "react";
import { CalendarDays } from "lucide-react";

// ─── Types ─────────────────────────────────────────────────────────────────

export interface StatusActivity {
  /** Activity label (e.g. "Actualizacion de Perfil") */
  label: string;
  /** Activity subtitle (e.g. "ULTIMA ACTIVIDAD") */
  subtitle: string;
  /** Time description (e.g. "HACE 6 HORAS") */
  timeAgo: string;
}

export interface CreationInfo {
  /** Creation date formatted (e.g. "10/06/2026") */
  date: string;
  /** Creator label (e.g. "Administrador del Sistema") */
  creator: string;
  /** Creator subtitle (e.g. "CREADO POR") */
  creatorSubtitle?: string;
}

export interface MetadataField {
  /** Field key label (e.g. "ROLE_ID", "SYS_CREATED") */
  key: string;
  /** Field value */
  value: string;
  /** Optional: highlight value with cyan color */
  highlight?: boolean;
}

export interface EntityStatusPanelProps {
  /** Current status section title */
  statusTitle?: string;
  /** Latest activity info */
  lastActivity?: StatusActivity;
  /** Creation info */
  creationInfo?: CreationInfo;
  /** Metadata section title */
  metadataTitle?: string;
  /** Key-value metadata fields */
  metadata?: MetadataField[];
}

// ─── Component ─────────────────────────────────────────────────────────────

export const EntityStatusPanel = memo(function EntityStatusPanel({
  statusTitle = "ESTADO ACTUAL",
  lastActivity,
  creationInfo,
  metadataTitle = "RECORD METADATA",
  metadata = [],
}: EntityStatusPanelProps) {
  return (
    <div className="flex flex-col gap-4">
      {/* ── Status + Activity Card ──────────────────────────────── */}
      {(lastActivity || creationInfo) && (
        <div
          className="flex flex-col rounded-lg overflow-hidden p-4 sm:p-5 gap-3 sm:gap-4"
          style={{
            background: "var(--color-bg-main-2)",
            border: "1px solid var(--color-border-light)",
          }}
        >
          {/* Header: ESTADO ACTUAL */}
          <div className="flex items-center justify-between">
            <span
              className="text-xs font-bold tracking-[0.2em] uppercase"
              style={{ color: "var(--color-text-tertiary)" }}
            >
              {statusTitle}
            </span>
            <CalendarDays
              size={16}
              style={{ color: "var(--color-cyan-500)" }}
            />
          </div>

          {/* Activity Block */}
          {lastActivity && (
            <div
              className="flex flex-col gap-2 p-4 rounded-lg"
              style={{ background: "var(--color-bg-main-1)" }}
            >
              {/* cyan time text (no background) */}
              <span
                className="text-[10px] font-bold tracking-wider uppercase"
                style={{ color: "var(--color-cyan-500)" }}
              >
                {lastActivity.timeAgo}
              </span>
              <span
                className="text-sm font-semibold mt-1"
                style={{ color: "var(--color-text-primary)" }}
              >
                {lastActivity.label}
              </span>
              <span
                className="text-[10px] font-mono tracking-[0.15em] uppercase"
                style={{ color: "var(--color-text-tertiary)" }}
              >
                {lastActivity.subtitle}
              </span>
            </div>
          )}

          {/* Creation Block */}
          {creationInfo && (
            <div
              className="flex flex-col gap-2 p-4 rounded-lg"
              style={{ background: "var(--color-bg-main-1)" }}
            >
              {/*  date text  */}
              <span
                className="text-[10px] font-bold tracking-wider"
                style={{ color: "var(--color-cyan-500)" }}
              >
                {creationInfo.date}
              </span>
              <span
                className="text-sm font-semibold mt-1"
                style={{ color: "var(--color-text-primary)" }}
              >
                {creationInfo.creator}
              </span>
              <span
                className="text-[10px] font-mono tracking-[0.15em] uppercase"
                style={{ color: "var(--color-text-tertiary)" }}
              >
                {creationInfo.creatorSubtitle || "CREADO POR"}
              </span>
            </div>
          )}
        </div>
      )}

      {/* ── Record Metadata Card (separate card) ────────────────── */}
      {metadata.length > 0 && (
        <div
          className="flex flex-col rounded-lg overflow-hidden p-4 sm:p-5 gap-4 sm:gap-5"
          style={{
            background: "var(--color-bg-main-2)",
            border: "1px solid var(--color-border-light)",
          }}
        >
          {/* Header */}
          <div
            className="flex justify-center pb-4"
            style={{
              borderBottom: "1px solid var(--color-bg-main-1)",
            }}
          >
            <span
              className="text-xs font-bold tracking-[0.2em] uppercase"
              style={{ color: "var(--color-text-tertiary)" }}
            >
              {metadataTitle}
            </span>
          </div>

          {/* Key-value rows */}
          <div className="flex flex-col gap-4">
            {metadata.map((field) => (
              <div
                key={field.key}
                className="flex items-center justify-between"
              >
                <span
                  className="text-[11px] font-mono uppercase tracking-wider"
                  style={{ color: "var(--color-text-tertiary)" }}
                >
                  {field.key}
                </span>
                <span
                  className="text-[11px] font-mono tracking-wider"
                  style={{
                    color: field.highlight
                      ? "var(--color-cyan-500)"
                      : "var(--color-text-secondary)",
                  }}
                >
                  {field.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
});
