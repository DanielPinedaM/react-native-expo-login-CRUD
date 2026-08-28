import type { ApiResponse } from '@/core/http/api-response.interface';
import { decreaseActiveRequests } from '@/core/http/interceptors/loader.interceptor';
import { FALLBACK_MESSAGE } from '@/core/http/http-status-messages.constant';
import type { AxiosResponse } from 'axios';

export const successResponseInterceptor = (response: AxiosResponse): ApiResponse => {
  decreaseActiveRequests();

  return {
    success: true,
    status: response.status,
    message: FALLBACK_MESSAGE(response.status),
    data: response.data,
  };
};
