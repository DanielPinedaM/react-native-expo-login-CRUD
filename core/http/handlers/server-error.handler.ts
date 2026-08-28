import { showToast } from '@/features/toast/toast.store';

const TOAST_MESSAGE = 'Tuvimos un problema y no pudimos completar la acción. Intenta de nuevo en unos minutos.';

export const handleServerError = (url: string): void => {
  console.error('❌ [server-error.handler.ts] error: ', {
    status: 'Error >= 500: Internal Server Error',
    detail: `error en el servidor en la URL ${url}`,
    action: `Mostrar toast '${TOAST_MESSAGE}'`,
    url: url,
  });

  showToast(TOAST_MESSAGE);
};
