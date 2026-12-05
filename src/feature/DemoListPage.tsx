import React, { useState, useMemo } from "react";
import {
  Users,
  UserPlus,
  Download,
  Eye,
  Edit,
  Trash2,
  TrendingUp,
  AlertCircle,
  Building2,
  Phone,
  Mail,
  Sun,
  Moon,
  Palette,
} from "lucide-react";

import { useUIStore } from "@/shared/store/ui.store";
import { ACCENT_COLORS, type AccentColor } from "@/shared/types/ui.types";

import { Button } from "@/shared/components/atoms/Button";
import { Avatar } from "@/shared/components/atoms/Avatar";
import { FormField } from "@/shared/components/molecules/forms/FormField";
import { SelectField } from "@/shared/components/molecules/forms/SelectField";
import { DateRangePicker } from "@/shared/components/molecules/forms/DateRangePicker";
import { StatusBadge, type StatusVariant } from "@/shared/components/molecules/data-display/StatusBadge";
import { RowActions, type RowActionItem } from "@/shared/components/molecules/data-display/RowActions";
import { ConfirmDialog } from "@/shared/components/molecules/overlays/ConfirmDialog";
import { FormModal } from "@/shared/components/organisms/FormModal";
import { DetailDrawer } from "@/shared/components/organisms/DetailDrawer";
import { ListPageTemplate } from "@/shared/components/templates/ListPageTemplate";
import { type DataTableColumn } from "@/shared/components/organisms/DataTable";

// ─── Datos Ficticios Realistas del ERP ──────────────────────────────────────
interface EmployeeRecord extends Record<string, unknown> {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  status: "active" | "inactive" | "pending";
  sales: string;
  avatar?: string;
  joinedAt: string;
}

const MOCK_DATA: EmployeeRecord[] = [
  {
    id: "EMP-001",
    name: "Carlos Mendoza",
    email: "carlos.mendoza@erp-tech.com",
    role: "Director de Operaciones",
    department: "Operaciones",
    status: "active",
    sales: "$42,500",
    joinedAt: "2024-01-15",
  },
  {
    id: "EMP-002",
    name: "Ana Sofía Herrera",
    email: "ana.herrera@erp-tech.com",
    role: "Líder de Ventas",
    department: "Comercial",
    status: "active",
    sales: "$78,200",
    joinedAt: "2024-02-10",
  },
  {
    id: "EMP-003",
    name: "Roberto Gómez",
    email: "roberto.gomez@erp-tech.com",
    role: "Contador General",
    department: "Finanzas",
    status: "pending",
    sales: "$0",
    joinedAt: "2024-03-01",
  },
  {
    id: "EMP-004",
    name: "Lucía Villalobos",
    email: "lucia.villalobos@erp-tech.com",
    role: "Gerente de Logística",
    department: "Almacén",
    status: "active",
    sales: "$29,400",
    joinedAt: "2024-01-20",
  },
  {
    id: "EMP-005",
    name: "Martín Benítez",
    email: "martin.benitez@erp-tech.com",
    role: "Soporte Técnico Senior",
    department: "TI",
    status: "inactive",
    sales: "$0",
    joinedAt: "2023-11-05",
  },
  {
    id: "EMP-006",
    name: "Valeria Duarte",
    email: "valeria.duarte@erp-tech.com",
    role: "Especialista en Facturación",
    department: "Finanzas",
    status: "active",
    sales: "$35,100",
    joinedAt: "2024-04-12",
  },
];

export const DemoListPage: React.FC = () => {
  // Store UI
  const { theme, accent, setTheme, setAccent } = useUIStore();

  // Estados de Demostración del Template
  const [simulatedState, setSimulatedState] = useState<"data" | "loading" | "empty" | "error">("data");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState<string | number | undefined>(undefined);
  const [statusFilter, setStatusFilter] = useState<string | number | undefined>(undefined);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  // Modales interactivos
  const [selectedRecord, setSelectedRecord] = useState<EmployeeRecord | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState<EmployeeRecord | null>(null);

  // Filtrado reactivo en memoria
  const filteredData = useMemo(() => {
    if (simulatedState === "empty") return [];
    if (simulatedState === "loading" || simulatedState === "error") return [];

    return MOCK_DATA.filter((item) => {
      const matchesSearch =
        search === "" ||
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.email.toLowerCase().includes(search.toLowerCase()) ||
        item.role.toLowerCase().includes(search.toLowerCase());

      const matchesDept = !departmentFilter || item.department === departmentFilter;
      const matchesStatus = !statusFilter || item.status === statusFilter;

      return matchesSearch && matchesDept && matchesStatus;
    });
  }, [simulatedState, search, departmentFilter, statusFilter]);

  // Columnas tipadas
  const columns: DataTableColumn<EmployeeRecord>[] = [
    {
      key: "employee",
      title: "Colaborador",
      dataIndex: "name",
      sortable: true,
      render: (_value, record) => (
        <div className="flex items-center gap-3">
          <Avatar size="default">{record.name.charAt(0)}</Avatar>
          <div className="flex flex-col">
            <span className="font-semibold text-sm text-[var(--ui-text-primary)]">
              {record.name}
            </span>
            <span className="text-xs text-[var(--ui-text-secondary)]">
              {record.email}
            </span>
          </div>
        </div>
      ),
    },
    {
      key: "role",
      title: "Puesto y Área",
      dataIndex: "role",
      sortable: true,
      render: (_val, record) => (
        <div className="flex flex-col">
          <span className="text-sm text-[var(--ui-text-primary)]">{record.role}</span>
          <span className="text-xs text-[var(--ui-text-tertiary)] flex items-center gap-1">
            <Building2 size={11} /> {record.department}
          </span>
        </div>
      ),
    },
    {
      key: "status",
      title: "Estado",
      dataIndex: "status",
      render: (val) => {
        const variantMap: Record<string, { variant: StatusVariant; label: string }> = {
          active: { variant: "success", label: "Activo" },
          inactive: { variant: "danger", label: "Inactivo" },
          pending: { variant: "warning", label: "Pendiente" },
        };
        const config = variantMap[String(val)] ?? { variant: "neutral", label: "Desconocido" };
        return (
          <StatusBadge variant={config.variant} dot>
            {config.label}
          </StatusBadge>
        );
      },
    },
    {
      key: "sales",
      title: "Ventas Registradas",
      dataIndex: "sales",
      sortable: true,
      align: "right",
      render: (val) => (
        <span className="font-mono font-semibold text-sm text-[var(--ui-primary)]">
          {String(val)}
        </span>
      ),
    },
    {
      key: "actions",
      title: "Acciones",
      dataIndex: "id",
      align: "center",
      render: (_id, record, index) => {
        // Demostración interactiva de la regla de acciones (Requerimiento 3.3):
        // - El 1er registro simula tener 5 acciones (> 4), colapsando automáticamente a un botón elegante de (•••)
        // - Los demás registros tienen 3 acciones (<= 4), mostrándose directamente en línea con tooltip flotante superior
        const actions: RowActionItem[] = [
          {
            key: "view",
            label: "Ver detalles",
            icon: <Eye size={15} />,
            variant: "primary",
            tooltip: "Ver detalles del colaborador",
            onClick: () => {
              setSelectedRecord(record);
              setIsDrawerOpen(true);
            },
          },
          {
            key: "edit",
            label: "Editar colaborador",
            icon: <Edit size={15} />,
            variant: "primary",
            tooltip: "Editar colaborador",
            onClick: () => {
              setSelectedRecord(record);
              setIsFormModalOpen(true);
            },
          },
          ...(index === 0
            ? [
                {
                  key: "duplicate",
                  label: "Duplicar perfil",
                  icon: <UserPlus size={15} />,
                  variant: "primary" as const,
                  tooltip: "Duplicar información del colaborador",
                  onClick: () => {
                    setSelectedRecord(record);
                    setIsFormModalOpen(true);
                  },
                },
                {
                  key: "export",
                  label: "Exportar expediente",
                  icon: <Download size={15} />,
                  variant: "neutral" as const,
                  tooltip: "Descargar expediente en PDF",
                  onClick: () => {},
                },
              ]
            : []),
          {
            key: "delete",
            label: "Eliminar colaborador",
            icon: <Trash2 size={15} />,
            variant: "danger",
            tooltip: "Eliminar registro de colaborador",
            onClick: () => {
              setRecordToDelete(record);
              setIsDeleteModalOpen(true);
            },
          },
        ];

        return <RowActions actions={actions} maxInline={4} />;
      },
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--ui-bg-main)] text-[var(--ui-text-primary)] p-4 md:p-8 transition-colors duration-200">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* ── BARRA FLOTANTE DE CONTROL DE DEMOSTRACIÓN ───────────────────── */}
        <div className="p-4 bg-[var(--ui-bg-surface)] rounded-[var(--ui-radius-lg)] ui-border shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--ui-primary)]">
              Simulador de Estados del ERP:
            </span>
            <div className="flex items-center gap-1.5 flex-wrap">
              <Button
                size="small"
                type={simulatedState === "data" ? "primary" : "default"}
                onClick={() => setSimulatedState("data")}
              >
                Con Datos
              </Button>
              <Button
                size="small"
                type={simulatedState === "loading" ? "primary" : "default"}
                onClick={() => setSimulatedState("loading")}
              >
                Cargando (Skeleton)
              </Button>
              <Button
                size="small"
                type={simulatedState === "empty" ? "primary" : "default"}
                onClick={() => setSimulatedState("empty")}
              >
                Vacío (Empty)
              </Button>
              <Button
                size="small"
                type={simulatedState === "error" ? "primary" : "default"}
                danger
                onClick={() => setSimulatedState("error")}
              >
                Error (ErrorState)
              </Button>
            </div>
          </div>

          {/* Acceso Rápido al Cambio de Tema y Acento */}
          <div className="flex items-center gap-2">
            <Button
              size="small"
              icon={theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              {theme === "dark" ? "Claro" : "Oscuro"}
            </Button>

            <div className="flex items-center gap-1 border-l border-[var(--ui-border-soft)] pl-2">
              <Palette size={14} className="text-[var(--ui-text-secondary)]" />
              {ACCENT_COLORS.map((col: AccentColor) => (
                <Button
                  key={col}
                  size="small"
                  type={accent === col ? "primary" : "default"}
                  onClick={() => setAccent(col)}
                  className="capitalize text-xs"
                >
                  {col === "blue" ? "Azul" : col === "red" ? "Rojo" : "Verde"}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* ── LIST PAGE TEMPLATE EN ACCIÓN ─────────────────────────────────── */}
        <ListPageTemplate<EmployeeRecord>
          // 1. Encabezado
          header={{
            title: "Gestión de Personal y Colaboradores",
            subtitle: "Supervisión del equipo, departamentos y volumen de operaciones.",
            breadcrumbs: [
              { label: "Módulos" },
              { label: "Recursos Humanos" },
              { label: "Colaboradores" },
            ],
            actions: (
              <>
                <Button icon={<Download size={15} />}>Exportar Excel</Button>
                <Button
                  type="primary"
                  icon={<UserPlus size={15} />}
                  onClick={() => {
                    setSelectedRecord(null);
                    setIsFormModalOpen(true);
                  }}
                >
                  Nuevo Colaborador
                </Button>
              </>
            ),
          }}

          // 2. Tarjetas KPI
          stats={{
            cards: [
              {
                id: 1,
                label: "Total Colaboradores",
                value: "148",
                icon: <Users size={18} />,
                trend: { value: "+12% este mes", isPositive: true },
              },
              {
                id: 2,
                label: "Ventas Totales Equipo",
                value: "$185,200",
                icon: <TrendingUp size={18} />,
                trend: { value: "+8.4%", isPositive: true },
              },
              {
                id: 3,
                label: "Áreas Operativas",
                value: "6",
                icon: <Building2 size={18} />,
                hint: "100% de sucursales activas",
              },
              {
                id: 4,
                label: "Pendientes de Alta",
                value: "3",
                icon: <AlertCircle size={18} />,
                trend: { value: "Revisar contratos", isPositive: false },
              },
            ],
          }}

          // 3. Panel de Filtros (con botón "Abrir Filtros" desplegable hacia abajo y chips activos)
          filters={{
            filters: [
              {
                id: "department",
                label: "Departamento",
                value: departmentFilter,
                onClear: () => setDepartmentFilter(undefined),
                component: (
                  <FormField label="Departamento">
                    <SelectField
                      placeholder="Todos los departamentos"
                      value={departmentFilter}
                      onChange={(val) => setDepartmentFilter(val)}
                      options={[
                        { label: "Operaciones", value: "Operaciones" },
                        { label: "Comercial", value: "Comercial" },
                        { label: "Finanzas", value: "Finanzas" },
                        { label: "Almacén", value: "Almacén" },
                        { label: "TI", value: "TI" },
                      ]}
                    />
                  </FormField>
                ),
              },
              {
                id: "status",
                label: "Estado",
                value: statusFilter,
                displayValue:
                  statusFilter === "active"
                    ? "Activo"
                    : statusFilter === "pending"
                    ? "Pendiente"
                    : statusFilter === "inactive"
                    ? "Inactivo"
                    : undefined,
                onClear: () => setStatusFilter(undefined),
                component: (
                  <FormField label="Estado">
                    <SelectField
                      placeholder="Todos los estados"
                      value={statusFilter}
                      onChange={(val) => setStatusFilter(val)}
                      options={[
                        { label: "Activo", value: "active" },
                        { label: "Pendiente", value: "pending" },
                        { label: "Inactivo", value: "inactive" },
                      ]}
                    />
                  </FormField>
                ),
              },
              {
                id: "dateRange",
                label: "Fecha de Ingreso",
                component: (
                  <FormField label="Fecha de Registro">
                    <DateRangePicker />
                  </FormField>
                ),
              },
              // 4to filtro: se ocultará automáticamente bajo "Más filtros"
              {
                id: "roleLevel",
                label: "Nivel de Puesto",
                component: (
                  <FormField label="Nivel / Jerarquía">
                    <SelectField
                      placeholder="Seleccionar nivel..."
                      options={[
                        { label: "Directivo / Gerencial", value: "lead" },
                        { label: "Senior", value: "senior" },
                        { label: "Operativo", value: "staff" },
                      ]}
                    />
                  </FormField>
                ),
              },
            ],
            activeCount: (departmentFilter ? 1 : 0) + (statusFilter ? 1 : 0),
            onReset: () => {
              setDepartmentFilter(undefined);
              setStatusFilter(undefined);
            },
          }}

          // 4. Toolbar
          toolbar={{
            searchValue: search,
            onSearchChange: setSearch,
            searchPlaceholder: "Buscar por nombre, correo o puesto...",
            shownCount: filteredData.length,
            totalCount: MOCK_DATA.length,
            isRefreshing,
            onRefresh: () => {
              setIsRefreshing(true);
              window.setTimeout(() => {
                setSimulatedState("data");
                setIsRefreshing(false);
              }, 600);
            },
          }}

          // 5. Tabla
          table={{
            columns,
            data: filteredData,
            selectable: true,
            emptyText: "No se encontraron colaboradores coincidentes",
            emptyActionLabel: "Limpiar filtros",
            onEmptyAction: () => {
              setSearch("");
              setDepartmentFilter(undefined);
              setStatusFilter(undefined);
              setSimulatedState("data");
            },
          }}

          // 6. Paginación
          pagination={{
            resetKey: [search, departmentFilter, statusFilter],
            current: currentPage,
            pageSize,
            total: filteredData.length,
            onChange: (page, size) => {
              setCurrentPage(page);
              setPageSize(size);
            },
          }}

          // 7. Error State (cuando simulatedState === 'error')
          error={
            simulatedState === "error"
              ? {
                  title: "Error al sincronizar con el módulo de RRHH",
                  message: "La conexión con el microservicio de personal ha fallado. Haz clic en reintentar para restablecer la comunicación.",
                  onRetry: () => setSimulatedState("data"),
                }
              : null
          }
          loading={simulatedState === "loading"}
        >
          {/* ── MODAL DE CREACIÓN / EDICIÓN ──────────────────────────────── */}
          <FormModal
            open={isFormModalOpen}
            title={selectedRecord ? "Editar Colaborador" : "Nuevo Colaborador"}
            subtitle="Ingresa la información institucional para dar de alta en el sistema."
            onClose={() => setIsFormModalOpen(false)}
            onSubmit={() => {
              setIsFormModalOpen(false);
            }}
            submitLabel="Guardar Información"
          >
            <div className="space-y-4">
              <FormField label="Nombre Completo" required>
                <input
                  defaultValue={selectedRecord?.name ?? ""}
                  placeholder="Ej. Juan Pérez González"
                  className="w-full px-3 py-2 text-sm rounded-[var(--ui-radius-md)] bg-[var(--ui-bg-surface)] ui-border outline-none focus:border-[var(--ui-primary)]"
                />
              </FormField>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField label="Correo Institucional" required>
                  <input
                    defaultValue={selectedRecord?.email ?? ""}
                    placeholder="correo@erp-tech.com"
                    type="email"
                    className="w-full px-3 py-2 text-sm rounded-[var(--ui-radius-md)] bg-[var(--ui-bg-surface)] ui-border outline-none focus:border-[var(--ui-primary)]"
                  />
                </FormField>
                <FormField label="Departamento" required>
                  <SelectField
                    placeholder="Seleccionar..."
                    defaultValue={selectedRecord?.department}
                    options={[
                      { label: "Operaciones", value: "Operaciones" },
                      { label: "Comercial", value: "Comercial" },
                      { label: "Finanzas", value: "Finanzas" },
                      { label: "TI", value: "TI" },
                    ]}
                  />
                </FormField>
              </div>

              <FormField label="Puesto / Cargo" required>
                <input
                  defaultValue={selectedRecord?.role ?? ""}
                  placeholder="Ej. Director de Finanzas"
                  className="w-full px-3 py-2 text-sm rounded-[var(--ui-radius-md)] bg-[var(--ui-bg-surface)] ui-border outline-none focus:border-[var(--ui-primary)]"
                />
              </FormField>
            </div>
          </FormModal>

          {/* ── DRAWER DE DETALLE ────────────────────────────────────────── */}
          <DetailDrawer
            open={isDrawerOpen}
            onClose={() => setIsDrawerOpen(false)}
            title={selectedRecord?.name}
            subtitle={selectedRecord?.role}
            actions={
              <Button type="primary" onClick={() => setIsDrawerOpen(false)}>
                Aceptar
              </Button>
            }
          >
            {selectedRecord && (
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 rounded-[var(--ui-radius-lg)] bg-[var(--ui-bg-muted)]">
                  <Avatar size={64}>{selectedRecord.name.charAt(0)}</Avatar>
                  <div className="flex flex-col">
                    <span className="font-bold text-lg">{selectedRecord.name}</span>
                    <span className="text-sm text-[var(--ui-text-secondary)]">{selectedRecord.email}</span>
                    <div className="mt-1">
                      <StatusBadge variant={selectedRecord.status === "active" ? "success" : "warning"} dot>
                        {selectedRecord.status.toUpperCase()}
                      </StatusBadge>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm font-bold uppercase text-[var(--ui-text-tertiary)] tracking-wider">
                    Información de Contratación
                  </h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-xs text-[var(--ui-text-secondary)] block">ID Empleado</span>
                      <span className="font-semibold">{selectedRecord.id}</span>
                    </div>
                    <div>
                      <span className="text-xs text-[var(--ui-text-secondary)] block">Departamento</span>
                      <span className="font-semibold">{selectedRecord.department}</span>
                    </div>
                    <div>
                      <span className="text-xs text-[var(--ui-text-secondary)] block">Fecha de Ingreso</span>
                      <span className="font-semibold">{selectedRecord.joinedAt}</span>
                    </div>
                    <div>
                      <span className="text-xs text-[var(--ui-text-secondary)] block">Volumen Registrado</span>
                      <span className="font-semibold text-[var(--ui-primary)]">{selectedRecord.sales}</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-[var(--ui-radius-md)] ui-border space-y-2">
                  <span className="text-xs font-semibold text-[var(--ui-text-secondary)] block">
                    Canales de Contacto Directo
                  </span>
                  <div className="flex items-center gap-2 text-sm text-[var(--ui-text-primary)]">
                    <Mail size={14} className="text-[var(--ui-text-tertiary)]" /> {selectedRecord.email}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[var(--ui-text-primary)]">
                    <Phone size={14} className="text-[var(--ui-text-tertiary)]" /> +52 (55) 4892-1093
                  </div>
                </div>
              </div>
            )}
          </DetailDrawer>

          {/* ── DIÁLOGO DE ELIMINACIÓN ───────────────────────────────────── */}
          <ConfirmDialog
            open={isDeleteModalOpen}
            variant="danger"
            title="¿Eliminar colaborador?"
            description={`¿Estás seguro de dar de baja a ${recordToDelete?.name}? Se revocarán sus accesos y permisos en todos los módulos del ERP.`}
            confirmLabel="Sí, eliminar"
            cancelLabel="Cancelar"
            onCancel={() => setIsDeleteModalOpen(false)}
            onConfirm={() => {
              setIsDeleteModalOpen(false);
            }}
          />
        </ListPageTemplate>

      </div>
    </div>
  );
};

export default DemoListPage;
