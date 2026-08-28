import { useAuthStore } from "@/features/auth/auth.store";
import { showToast } from "@/features/toast/toast.store";

const TOAST_MESSAGE =
  "Tu sesión se cerró. Inicia sesión de nuevo para continuar.";

export const handleUnauthenticatedError = (url: string): void => {
  console.error("❌ [unauthenticated-error.handler.ts] error: ", {
    status: "Error 401: unauthenticated",
    detail: "El usuario no está autenticado o la sesión ha expirado",
    action: `Mostrar toast '${TOAST_MESSAGE}' y re-dirigir al usuario a la página de inicio de sesión`,
    url: url,
  });

  showToast(TOAST_MESSAGE);

  useAuthStore.getState().signOut();
};
