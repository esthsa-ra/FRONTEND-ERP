import React, { useState } from "react";
import {
  Sun,
  Moon,
  RotateCcw,
  Palette,
  Type,
  Square,
  Sparkles,
  Search,
  Send,
  User,
  Bell,
  Check,
  Info,
  ShieldAlert,
  Layers,
} from "lucide-react";

import { useUIStore } from "@/shared/store/ui.store";
import {
  ACCENT_COLORS,
  FONT_SIZES,
  RADIUS_AXES,
  BORDER_AXES,
  type AccentColor,
  type FontSize,
  type RadiusAxis,
  type BorderAxis,
} from "@/shared/types/ui.types";

import { Button } from "@/shared/components/atoms/Button";
import { Input } from "@/shared/components/atoms/Input";
import { Textarea } from "@/shared/components/atoms/Textarea";
import { Checkbox } from "@/shared/components/atoms/Checkbox";
import { Switch } from "@/shared/components/atoms/Switch";
import { Badge } from "@/shared/components/atoms/Badge";
import { Avatar } from "@/shared/components/atoms/Avatar";
import { Spinner } from "@/shared/components/atoms/Spinner";
import { Skeleton } from "@/shared/components/atoms/Skeleton";
import { Divider } from "@/shared/components/atoms/Divider";
import { Tooltip } from "@/shared/components/atoms/Tooltip";

export const DesignLabPage: React.FC = () => {
  const {
    theme,
    accent,
    fontSize,
    radius,
    border,
    setTheme,
    setAccent,
    setFontSize,
    setRadius,
    setBorder,
    resetPreferences,
  } = useUIStore();

  const [btnLoading, setBtnLoading] = useState(false);
  const [switchChecked, setSwitchChecked] = useState(true);
  const [checkboxChecked, setCheckboxChecked] = useState(true);

  return (
    <div className="min-h-screen bg-[var(--ui-bg-main)] text-[var(--ui-text-primary)] p-4 md:p-8 transition-colors duration-200">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* ENCABEZADO Y ACCIONES RÁPIDAS */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-[var(--ui-bg-surface)] rounded-[var(--ui-radius-lg)] ui-border shadow-sm">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Sparkles className="text-primary" size={24} />
              <h1 className="text-xl md:text-2xl font-bold tracking-tight">
                Laboratorio de Sistema de Diseño ERP
              </h1>
            </div>
            <p className="text-xs md:text-sm text-[var(--ui-text-secondary)]">
              Panel interactivo para validar tokens de color, acentos, tipografía, radios y átomos de Ant Design en tiempo real.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              icon={<RotateCcw size={16} />}
              onClick={resetPreferences}
              tooltip="Restablecer valores iniciales"
            >
              Restablecer
            </Button>
          </div>
        </header>

        {/* CONTROLES DE PERSONALIZACIÓN */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          
          {/* MODO VISUAL */}
          <div className="p-4 bg-[var(--ui-bg-surface)] rounded-[var(--ui-radius-md)] ui-border space-y-3">
            <div className="flex items-center gap-2 font-medium text-xs md:text-sm">
              {theme === "dark" ? <Moon size={16} className="text-primary" /> : <Sun size={16} className="text-primary" />}
              <span>Modo</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <Button
                type={theme === "light" ? "primary" : "default"}
                onClick={() => setTheme("light")}
                icon={<Sun size={14} />}
                size="small"
                block
              >
                Claro
              </Button>
              <Button
                type={theme === "dark" ? "primary" : "default"}
                onClick={() => setTheme("dark")}
                icon={<Moon size={14} />}
                size="small"
                block
              >
                Oscuro
              </Button>
            </div>
          </div>

          {/* COLOR DE ACENTO */}
          <div className="p-4 bg-[var(--ui-bg-surface)] rounded-[var(--ui-radius-md)] ui-border space-y-3">
            <div className="flex items-center gap-2 font-medium text-xs md:text-sm">
              <Palette size={16} className="text-primary" />
              <span>Acento</span>
            </div>
            <div className="grid grid-cols-3 gap-1">
              {ACCENT_COLORS.map((col: AccentColor) => {
                const label = col === "blue" ? "Azul" : col === "red" ? "Rojo" : "Verde";
                const isSelected = accent === col;
                return (
                  <Button
                    key={col}
                    type={isSelected ? "primary" : "default"}
                    onClick={() => setAccent(col)}
                    size="small"
                    className="capitalize text-xs px-1"
                    block
                  >
                    {label}
                  </Button>
                );
              })}
            </div>
          </div>

          {/* ESCALA TIPOGRÁFICA */}
          <div className="p-4 bg-[var(--ui-bg-surface)] rounded-[var(--ui-radius-md)] ui-border space-y-3">
            <div className="flex items-center gap-2 font-medium text-xs md:text-sm">
              <Type size={16} className="text-primary" />
              <span>Fuente</span>
            </div>
            <div className="grid grid-cols-3 gap-1">
              {FONT_SIZES.map((size: FontSize) => {
                const label = size === "small" ? "Sm" : size === "normal" ? "Md" : "Lg";
                return (
                  <Button
                    key={size}
                    type={fontSize === size ? "primary" : "default"}
                    onClick={() => setFontSize(size)}
                    size="small"
                    className="text-xs px-1"
                    block
                  >
                    {label}
                  </Button>
                );
              })}
            </div>
          </div>

          {/* RADIOS DE BORDES */}
          <div className="p-4 bg-[var(--ui-bg-surface)] rounded-[var(--ui-radius-md)] ui-border space-y-3">
            <div className="flex items-center gap-2 font-medium text-xs md:text-sm">
              <Square size={16} className="text-primary" />
              <span>Radio</span>
            </div>
            <div className="grid grid-cols-3 gap-1">
              {RADIUS_AXES.map((rad: RadiusAxis) => {
                const label = rad === "rounded" ? "Redon" : rad === "semi-rounded" ? "Semi" : "Recto";
                return (
                  <Button
                    key={rad}
                    type={radius === rad ? "primary" : "default"}
                    onClick={() => setRadius(rad)}
                    size="small"
                    className="text-xs px-1"
                    block
                  >
                    {label}
                  </Button>
                );
              })}
            </div>
          </div>

          {/* INTENSIDAD DE BORDE */}
          <div className="p-4 bg-[var(--ui-bg-surface)] rounded-[var(--ui-radius-md)] ui-border space-y-3">
            <div className="flex items-center gap-2 font-medium text-xs md:text-sm">
              <Layers size={16} className="text-primary" />
              <span>Borde</span>
            </div>
            <div className="grid grid-cols-3 gap-1">
              {BORDER_AXES.map((b: BorderAxis) => {
                const label = b === "none" ? "Sin" : b === "subtle" ? "Sutil" : "Fuerte";
                return (
                  <Button
                    key={b}
                    type={border === b ? "primary" : "default"}
                    onClick={() => setBorder(b)}
                    size="small"
                    className="text-xs px-1"
                    block
                  >
                    {label}
                  </Button>
                );
              })}
            </div>
          </div>

        </div>

        {/* DEMO DE ESTILOS: TIPOGRAFÍA Y TOKENS */}
        <section className="p-6 bg-[var(--ui-bg-surface)] rounded-[var(--ui-radius-lg)] ui-border space-y-4">
          <h2 className="text-base font-semibold text-[var(--ui-text-primary)]">
            Muestra Tipográfica y Jerarquía
          </h2>
          <div className="space-y-2">
            <h1 className="text-3xl font-extrabold tracking-tight">H1: Título Principal del ERP (3xl)</h1>
            <h2 className="text-2xl font-bold">H2: Subtítulo de Módulo o Sección (2xl)</h2>
            <h3 className="text-xl font-semibold">H3: Encabezado de Tarjeta o Tabla (xl)</h3>
            <p className="text-base text-[var(--ui-text-secondary)]">
              Texto base (Base): Sistema ERP centralizado con Ant Design + Tailwind CSS + Zustand. Modifica la apariencia con los selectores superiores para ver el cambio instantáneo.
            </p>
            <p className="text-xs text-[var(--ui-text-tertiary)]">
              Texto pequeño (xs): Nota al pie, identificadores de auditoría y metadatos secundarios.
            </p>
          </div>
        </section>

        {/* CATÁLOGO DE ÁTOMOS */}
        <div className="space-y-6">
          <h2 className="text-lg font-bold">Catálogo de Átomos Implementados</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* BOTONES */}
            <div className="p-6 bg-[var(--ui-bg-surface)] rounded-[var(--ui-radius-lg)] ui-border space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-sm">Botones (Button)</span>
                <span className="text-xs text-[var(--ui-text-secondary)]">Variantes y Estados</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button type="primary" icon={<Send size={15} />}>
                  Primary
                </Button>
                <Button icon={<Search size={15} />}>Default</Button>
                <Button type="dashed">Dashed</Button>
                <Button type="primary" danger icon={<ShieldAlert size={15} />}>
                  Danger
                </Button>
                <Button type="text">Text</Button>
                <Button type="link">Link</Button>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button
                  type="primary"
                  loading={btnLoading}
                  onClick={() => setBtnLoading(!btnLoading)}
                >
                  {btnLoading ? "Cargando..." : "Alternar Loading"}
                </Button>
                <Button disabled>Disabled</Button>
                <Button icon={<Bell size={15} />} tooltip="Notificaciones (Solo icono con Tooltip)" />
              </div>
            </div>

            {/* INPUTS Y TEXTAREAS */}
            <div className="p-6 bg-[var(--ui-bg-surface)] rounded-[var(--ui-radius-lg)] ui-border space-y-4">
              <span className="font-semibold text-sm">Campos de Texto (Input & Textarea)</span>
              <div className="space-y-3">
                <Input
                  placeholder="Input básico con allowClear"
                  prefix={<Search size={15} className="text-[var(--ui-text-tertiary)]" />}
                />
                <Input.Password placeholder="Contraseña segura" />
                <Textarea placeholder="Área de texto responsiva y configurable..." rows={3} />
              </div>
            </div>

            {/* CHECKBOXES & SWITCHES */}
            <div className="p-6 bg-[var(--ui-bg-surface)] rounded-[var(--ui-radius-lg)] ui-border space-y-4">
              <span className="font-semibold text-sm">Selección (Checkbox & Switch)</span>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-4">
                  <Checkbox
                    checked={checkboxChecked}
                    onChange={(e) => setCheckboxChecked(e.target.checked)}
                  >
                    Permitir notificaciones de sistema
                  </Checkbox>
                  <Checkbox disabled checked>
                    Opción bloqueada
                  </Checkbox>
                </div>

                <div className="flex items-center gap-4 pt-2">
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={switchChecked}
                      onChange={setSwitchChecked}
                    />
                    <span className="text-xs">Estado activo ({switchChecked ? "ON" : "OFF"})</span>
                  </div>
                  <Switch disabled checked />
                </div>
              </div>
            </div>

            {/* BADGES & AVATARES */}
            <div className="p-6 bg-[var(--ui-bg-surface)] rounded-[var(--ui-radius-lg)] ui-border space-y-4">
              <span className="font-semibold text-sm">Identidad y Estado (Badge & Avatar)</span>
              <div className="flex items-center gap-6">
                <Badge count={5}>
                  <Avatar shape="square" size="large" icon={<User size={18} />} />
                </Badge>

                <Badge dot color="green">
                  <Avatar size="large">AD</Avatar>
                </Badge>

                <Avatar.Group max={{ count: 2 }}>
                  <Avatar className="bg-primary text-white">OP</Avatar>
                  <Avatar>JD</Avatar>
                  <Avatar>MR</Avatar>
                </Avatar.Group>

                <Badge count="Nuevo" style={{ backgroundColor: "var(--ui-primary)" }} />
              </div>
            </div>

            {/* SPINNERS & SKELETONS */}
            <div className="p-6 bg-[var(--ui-bg-surface)] rounded-[var(--ui-radius-lg)] ui-border space-y-4">
              <span className="font-semibold text-sm">Carga (Spinner & Skeleton)</span>
              <div className="space-y-4">
                <div className="flex items-center gap-6">
                  <Spinner size="small" />
                  <Spinner />
                  <Spinner useLucide />
                  <span className="text-xs text-[var(--ui-text-secondary)]">Indicadores de carga</span>
                </div>
                <div className="pt-2">
                  <Skeleton active paragraph={{ rows: 2 }} />
                </div>
              </div>
            </div>

            {/* DIVIDERS & TOOLTIPS */}
            <div className="p-6 bg-[var(--ui-bg-surface)] rounded-[var(--ui-radius-lg)] ui-border space-y-4">
              <span className="font-semibold text-sm">Separación & Asistencia (Divider & Tooltip)</span>
              <div className="space-y-3">
                <p className="text-xs text-[var(--ui-text-secondary)]">
                  Pasa el mouse sobre los elementos para activar tooltips:
                </p>
                <div className="flex items-center gap-4">
                  <Tooltip title="Información contextual importante del ERP">
                    <Button icon={<Info size={15} />}>Hover Me</Button>
                  </Tooltip>

                  <Tooltip title="Acción confirmada">
                    <span className="inline-flex items-center gap-1 text-xs cursor-pointer text-primary underline">
                      <Check size={14} /> Ayuda rápida
                    </span>
                  </Tooltip>
                </div>

                <Divider style={{ margin: "16px 0" }}>Separador con texto</Divider>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default DesignLabPage;
