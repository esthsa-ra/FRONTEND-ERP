// src/shared/components/feedback/EntityDetailHeader.tsx
//
// Reusable header for entity detail pages (Person, User, Branch, etc.).
// No hardcoded references to any specific module — everything via props.
//
// Features:
//   · Avatar with configurable fallback icon per entity type
//   · Entity name + status badge
//   · Entity type label + ID
//   · Counter labels (configurable list)
//   · "Back" (gray) and "Edit Profile" (pink accent) action buttons

import { memo } from "react";
import type { ReactNode } from "react";
import { ArrowLeft, Pencil } from "lucide-react";
import { Tag } from "./Tag";
import type { TagColorKey } from "./Tag";

// ─── Types ─────────────────────────────────────────────────────────────────

export interface EntityCounter {
  /** Label for the counter (e.g. "CONTACTOS") */
  label: string;
  /** Count value */
  count: number;
}

export interface EntityDetailHeaderProps {
  /** Entity avatar/photo URL — if null, fallbackIcon is shown */
  avatarUrl?: string | null;
  /** Fallback icon when no photo exists (e.g. User, Building2, MapPin) */
  fallbackIcon: ReactNode;
  /** Avatar background color (CSS variable or hex) */
  avatarBgColor?: string;
  /** Entity display name */
  name: string;
  /** Status badge label (e.g. "ACTIVO", "INACTIVO") */
  statusLabel: string;
  /** Status badge color key */
  statusColorKey: TagColorKey;
  /** Entity type label (e.g. "PERSONA MORAL", "SUCURSAL") */
  entityTypeLabel: string;
  /** Entity ID to show (e.g. "ID: #013") */
  entityId: string;
  /** Array of counter labels to show below the type */
  counters?: EntityCounter[];
  /** Back button label */
  backLabel?: string;
  /** Fires when "Back" is clicked */
  onBack: () => void;
  /** Edit button label */
  editLabel?: string;
  /** Fires when "Edit" is clicked — if undefined, edit button is hidden */
  onEdit?: () => void;
}

// ─── Component ─────────────────────────────────────────────────────────────

export const EntityDetailHeader = memo(function EntityDetailHeader({
  avatarUrl,
  fallbackIcon,
  avatarBgColor = "var(--color-blue-500)",
  name,
  statusLabel,
  statusColorKey,
  entityTypeLabel,
  entityId,
  counters = [],
  backLabel = "Volver",
  onBack,
  editLabel = "Editar Perfil",
  onEdit,
}: EntityDetailHeaderProps) {
  return (
    <div
      className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-2"
    >
      {/* ── Left: Avatar + Info ─────────────────────────────────── */}
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="relative">
          <div
            className="flex-shrink-0 w-20 h-20 rounded-sm overflow-hidden flex items-center justify-center"
            style={{
              background: avatarUrl ? "transparent" : avatarBgColor,
            }}
          >
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt={name}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-white flex items-center justify-center">
              {fallbackIcon}
            </span>
          )}
          </div>
          {/* Status Dot */}
          <div 
            className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-[2.5px]"
            style={{ 
              background: "var(--color-cyan-500)",
              borderColor: "var(--color-bg-main-1)"
            }}
          />
        </div>

        {/* Info Block */}
        <div className="flex flex-col gap-0.5">
          {/* Name + Status */}
          <div className="flex items-center gap-3 flex-wrap">
            <h1
              className="text-xl font-bold leading-tight"
              style={{ color: "var(--color-text-primary)" }}
            >
              {name}
            </h1>
            <Tag colorKey={statusColorKey} size="small">
              {statusLabel}
            </Tag>
          </div>

          {/* Entity Type + ID */}
          <div className="flex items-center gap-3 mt-0.5">
            <span
              className="text-xs font-bold tracking-widest uppercase"
              style={{ color: "var(--color-blue-500)" }}
            >
              {entityTypeLabel}
            </span>
            <span 
              className="text-[10px]" 
              style={{ color: "var(--color-text-tertiary)" }}
            >
              |
            </span>
            <span
              className="text-xs font-bold tracking-widest"
              style={{ color: "var(--color-blue-500)" }}
            >
              {entityId}
            </span>
          </div>

          {/* Counters — simple text labels like the reference */}
          {counters.length > 0 && (
            <div className="flex items-center gap-6 mt-2.5">
              {counters.map((counter, index) => (
                <div key={counter.label} className="flex items-center gap-6">
                  <div className="flex flex-col">
                    <span
                      className="text-[10px] font-bold tracking-widest uppercase"
                      style={{ color: "var(--color-text-tertiary)" }}
                    >
                      {counter.label}
                    </span>
                    <span
                      className="text-lg font-bold"
                      style={{ color: "var(--color-text-primary)" }}
                    >
                      {counter.count}
                    </span>
                  </div>
                  {index < counters.length - 1 && (
                    <div 
                      className="h-8 w-px" 
                      style={{ background: "var(--color-border-light)" }}
                    />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Right: Actions ──────────────────────────────────────── */}
      <div className="flex items-center gap-2.5 sm:self-start flex-shrink-0">
        {/* Back Button — gray neutral per REGLACOLORES */}
        <button
          type="button"
          onClick={onBack}
          className="
            flex items-center gap-2 px-4 py-2 text-sm font-medium
            transition-all duration-200 cursor-pointer
          "
          style={{
            background: "transparent",
            color: "var(--color-text-secondary)",
            border: "1px solid var(--color-border-light)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--color-text-quaternary)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
          }}
        >
          <ArrowLeft size={16} />
          {backLabel}
        </button>

        {/* Edit Button — pink accent per reference images */}
        {onEdit && (
          <button
            type="button"
            onClick={onEdit}
            className="
              flex items-center gap-2 px-4 py-2 text-sm font-medium
              transition-all duration-200 cursor-pointer
            "
            style={{
              background: "var(--color-blue-500)",
              color: "var(--color-white)",
              border: "none",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.opacity = "0.9";
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.opacity = "1";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <Pencil size={16} />
            {editLabel}
          </button>
        )}
      </div>
    </div>
  );
});
