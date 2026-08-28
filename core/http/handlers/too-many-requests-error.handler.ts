import { showToast } from '@/features/toast/toast.store';

const TOAST_MESSAGE = 'Estás haciendo esto demasiado rápido. Espera un momento e intenta de nuevo.';

export const handleTooManyRequestsError = (url: string): void => {
  console.error('❌ [too-many-requests-error.handler.ts] error: ', {
    status: 'Error 429: Too Many Requests',
    detail: 'El usuario ha superado el límite de peticiones HTTP permitidas en un periodo de tiempo',
    action: `Mostrar toast '${TOAST_MESSAGE}'`,
    url: url,
  });

  showToast(TOAST_MESSAGE);
};
