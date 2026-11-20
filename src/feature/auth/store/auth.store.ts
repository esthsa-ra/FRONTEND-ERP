//src/feature/auth/store/auth.store.ts
//funcion : Este archivo define un store de Zustand para manejar el estado de autenticación del usuario, específicamente 
// el token de autenticación. Proporciona funciones para establecer y limpiar el token, y sincroniza el estado con 
// el almacenamiento local (localStorage) para mantener la sesión del usuario entre recargas de página y pestañas del navegador.

import { create } from "zustand";

import { tokenManager } from "@/shared/lib/token-manager";

interface AuthState {
  token: string | null;
  setToken: (token: string) => void;
  clearToken: () => void;
}

/**
 * SOLO el token (para que React reaccione). Usuario, sucursal y permisos viven en React Query.
 * tokenManager (localStorage) sigue siendo la fuente de verdad; el store lo refleja.
 */
export const useAuthStore = create<AuthState>((set) => ({
  token: tokenManager.getToken(),
  setToken: (token) => {
    tokenManager.setToken(token);
    set({ token });
  },
  clearToken: () => {
    tokenManager.clear();
    set({ token: null });
  },
}));

// Si otra pestaña inicia o cierra sesión, esta se entera
window.addEventListener("storage", () => {
  useAuthStore.setState({ token: tokenManager.getToken() });
});
