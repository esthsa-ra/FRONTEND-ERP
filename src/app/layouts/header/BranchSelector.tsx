//src/app/layouts/header/BranchSelector.tsx
//funcion: Selector de sucursal activa. Si hay una sola, se muestra como etiqueta. 
// Si hay varias, se muestra un dropdown para cambiar la sucursal activa.

import { Building2, Check, ChevronDown, Loader2 } from "lucide-react";
import { useMatches, useNavigate } from "react-router-dom";

import { useBranchOptions, useSwitchBranch, useViewer } from "@/feature/auth";
import { getErrorMessage } from "@/shared/api/error.handler";
import { ROUTES } from "@/shared/config/routes.constants";
import { Dropdown, DropdownItem } from "@/shared/components/molecules/Dropdown";

const chipClass =
  "flex h-9 items-center gap-2 rounded-md border border-border bg-background px-3 text-sm text-foreground";

/**
 * 1 sucursal  → etiqueta fija con el nombre.
 * 2 o más     → selector. Al cambiar, el backend persiste el contexto y se recargan los datos.
 */
export function BranchSelector() {
  const { activeBranch, branchIds } = useViewer();
  const multiple = branchIds.length >= 2;

  const { options, isLoading, error, refetch } = useBranchOptions({ enabled: multiple });
  const { switchBranch, isPending, pendingBranchId } = useSwitchBranch();
  const navigate = useNavigate();
  const matches = useMatches();

  if (!activeBranch) return null;

  if (!multiple) {
    return (
      <div className={chipClass} title="Sucursal activa">
        <Building2 size={16} className="text-primary" />
        <span className="hidden max-w-40 truncate font-medium sm:inline">{activeBranch.name}</span>
      </div>
    );
  }

  // En una pantalla de detalle (/personas/5) el registro puede no existir en la otra sucursal
  const onDetailPage = Object.keys(matches[matches.length - 1]?.params ?? {}).length > 0;

  return (
    <Dropdown
      renderTrigger={(props, { open }) => (
        <button
          type="button"
          {...props}
          title="Cambiar sucursal"
          className={`${chipClass} transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-soft`}
        >
          {isPending ? (
            <Loader2 size={16} className="animate-spin text-primary" />
          ) : (
            <Building2 size={16} className="text-primary" />
          )}
          <span className="hidden max-w-40 truncate font-medium sm:inline">{activeBranch.name}</span>
          <ChevronDown
            size={14}
            className={`text-text-muted transition-transform ${open ? "rotate-180" : ""}`}
          />
        </button>
      )}
    >
      {({ close }) => (
        <div className="max-h-72 overflow-y-auto">
          <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-text-muted">Sucursal activa</p>

          {isLoading && <div className="mx-3 my-2 h-8 animate-pulse rounded-md bg-muted" />}

          {error && (
            <p role="alert" className="px-3 py-2 text-sm text-danger">
              {getErrorMessage(error)}{" "}
              <button className="underline" onClick={() => void refetch()}>
                Reintentar
              </button>
            </p>
          )}

          {options.map((branch) => {
            const isActive = branch.id === activeBranch.id;
            return (
              <DropdownItem
                key={branch.id}
                selected={isActive}
                disabled={isPending}
                icon={
                  pendingBranchId === branch.id ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : isActive ? (
                    <Check size={16} />
                  ) : (
                    <Building2 size={16} />
                  )
                }
                onClick={() => {
                  if (isActive) return close();
                  switchBranch(branch.id, {
                    onSuccess: () => {
                      close();
                      if (onDetailPage) navigate(ROUTES.root);
                    },
                  });
                }}
              >
                {branch.name}
              </DropdownItem>
            );
          })}
        </div>
      )}
    </Dropdown>
  );
}