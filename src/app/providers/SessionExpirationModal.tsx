//src/app/providers/SessionExpirationModal.tsx
//funcion: Modal de aviso de expiración de sesión. 
// Se monta solo mientras el aviso está abierto; lleva su propia cuenta regresiva de 1 s.
import { Modal } from "antd";
import { useEffect, useState } from "react";

import { tokenManager } from "@/shared/lib/token-manager";

interface Props {
  onContinue: () => void;
  onLogout: () => void;
  onExpire: () => void;
}

const format = (ms: number) => {
  const total = Math.max(0, Math.ceil(ms / 1000));
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
};

/** Se monta solo mientras el aviso está abierto; lleva su propia cuenta regresiva de 1 s. */
export function SessionExpirationModal({ onContinue, onLogout, onExpire }: Props) {
  const [remaining, setRemaining] = useState(() => tokenManager.getRemainingMs());

  useEffect(() => {
    const timer = window.setInterval(() => {
      const next = tokenManager.getRemainingMs();
      setRemaining(next);
      if (next <= 0) onExpire();
    }, 1000);
    return () => window.clearInterval(timer);
  }, [onExpire]);

  return (
    <Modal
      open
      centered
      closable={false}
      maskClosable={false}
      keyboard={false}
      title="Tu sesión está por expirar"
      okText="Continuar sesión"
      cancelText="Cerrar sesión"
      onOk={onContinue}
      onCancel={onLogout}
    >
      <p>
        Por inactividad, tu sesión se cerrará en <strong>{format(remaining)}</strong>.
      </p>
    </Modal>
  );
}
