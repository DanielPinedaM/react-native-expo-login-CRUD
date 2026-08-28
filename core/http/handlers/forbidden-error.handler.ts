import { showToast } from '@/features/toast/toast.store';
import { router } from 'expo-router';

const TOAST_MESSAGE = 'No tienes permiso para ver esta información.';

export const handleForbiddenError = (url: string): void => {
  console.error('❌ [forbidden-error.handler.ts] error: ', {
    status: 'Error 403: Forbidden',
    detail: 'El usuario está autenticado pero no tiene permisos para acceder al recurso',
    action: `Mostrar toast '${TOAST_MESSAGE}' y re-dirigir a la pagina anterior del historial`,
    url: url,
  });

  showToast(TOAST_MESSAGE);

  if (!router.canGoBack()) return;

  router.back();
};
