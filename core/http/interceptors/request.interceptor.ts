import { increaseActiveRequests } from '@/core/http/interceptors/loader.interceptor';
import type { InternalAxiosRequestConfig } from 'axios';

export const requestInterceptor = (
  config: InternalAxiosRequestConfig
): InternalAxiosRequestConfig => {
  increaseActiveRequests();

  return config;
};
