import type { ApiResponse } from '@/core/http/api-response.interface';
import { handleHttpError } from '@/core/http/handlers/handle-http-error.handler';
import { decreaseActiveRequests } from '@/core/http/interceptors/loader.interceptor';
import { FALLBACK_MESSAGE } from '@/core/http/http-status-messages.constant';
import type { AxiosError } from 'axios';

export const errorResponseInterceptor = (error: AxiosError): Promise<ApiResponse<null>> => {
  const status = error.response?.status ?? 0;
  const url = `${error.config?.baseURL ?? ''}${error.config?.url ?? ''}`;

  handleHttpError(status, url);
  decreaseActiveRequests();

  return Promise.resolve({
    success: false,
    status,
    message: FALLBACK_MESSAGE(status),
    data: null,
  });
};
