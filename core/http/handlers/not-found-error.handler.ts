import { showToast } from '@/features/toast/toast.store';

const TOAST_MESSAGE = 'No pudimos encontrar la información. Intenta de nuevo más tarde.';

export const handleNotFoundError = (url: string): void => {
  console.error('❌ [not-found-error.handler.ts] error: ', {
    status: 'Error 404: Not Found',
    detail: `endpoint no encontrado, la URL solicitada "${url}" NO existe en el servidor`,
    action: `Mostrar toast '${TOAST_MESSAGE}'`,
    url: url,
  });

  showToast(TOAST_MESSAGE);
};
