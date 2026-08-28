import { useLoaderStore } from '@/features/loader/loader.store';

let activeRequests = 0;

export const increaseActiveRequests = (): void => {
  activeRequests += 1;

  useLoaderStore.getState().setIsLoading(true);
};

export const decreaseActiveRequests = (): void => {
  activeRequests = Math.max(0, activeRequests - 1);

  if (activeRequests > 0) return;

  useLoaderStore.getState().setIsLoading(false);
};
