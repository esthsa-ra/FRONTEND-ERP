//src/shared/components/feedback/SessionExpirationModal.tsx

import { Modal, Typography, Button } from "antd";
import { TriangleAlert } from "lucide-react";

const { Text } = Typography;

interface Props {
  open: boolean;
  remainingMinutes: number;
  onContinue: () => void;
  onLogout: () => void;
}

export const SessionExpirationModal = ({ open, remainingMinutes, onContinue, onLogout }: Props) => {
  return (
    <Modal
      open={open}
      closable={false}
      keyboard={false}
      footer={null}
      centered
      width={380}
      style={{ maxWidth: "95vw" }}
      styles={{
        mask: {
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
        },
        body: {
          background: "var(--color-bg-secondary)",
          padding: 16,
        },
        root: {
          border: "2px solid var(--color-border-light)",
        }
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 16 }}>
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: "50%",
            background: "var(--color-yellow-500-bg, rgba(234, 179, 8, 0.12))",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <TriangleAlert size={26} color="var(--color-yellow-500)" />
        </div>

        <Text strong style={{ fontSize: 16, color: "var(--color-yellow-500)" }}>
          Sesión a punto de expirar
        </Text>

        <Text style={{ color: "var(--color-text-secondary)", fontSize: 13 }}>
          Por inactividad, tu sesión se cerrará automáticamente.
        </Text>

        <div
          style={{
            width: "100%",
            background: "var(--color-bg-tertiary)",
            borderRadius: 6,
            padding: "14px 0",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 4,
          }}
        >
          <Text strong style={{ fontSize: 26, color: "var(--color-yellow-500)" }}>
            {remainingMinutes}
          </Text>
          <Text style={{ color: "var(--color-text-secondary)", fontSize: 10, letterSpacing: 1 }}>
            MINUTOS RESTANTES
          </Text>
        </div>

        <div style={{ display: "flex", gap: 8, width: "100%" }}>
          <Button onClick={onLogout} danger style={{ flex: 1, minHeight: 44, borderRadius: 0 }}>
            Cerrar sesión
          </Button>
          <Button type="primary" onClick={onContinue} style={{ flex: 1, minHeight: 44, borderRadius: 0 }}>
            Continuar sesión
          </Button>
        </div>
      </div>
    </Modal>
  );
};