import { showToast } from '@/features/toast/toast.store';

const TOAST_MESSAGE = 'No hay conexión a internet. Te mostramos la información guardada en tu dispositivo.';

export const handleNetworkError = (url: string): void => {
  console.error('❌ [network-error.handler.ts] error: ', {
    status: 'Error de red: sin conexión',
    detail: `no se pudo establecer conexión con la URL ${url}`,
    action: `Mostrar toast '${TOAST_MESSAGE}'`,
    url: url,
  });

  showToast(TOAST_MESSAGE);
};
