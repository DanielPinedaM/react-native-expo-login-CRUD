import type { ApiResponse } from '@/core/http/api-response.interface';
import { errorResponseInterceptor } from '@/core/http/interceptors/error-response.interceptor';
import { requestInterceptor } from '@/core/http/interceptors/request.interceptor';
import { successResponseInterceptor } from '@/core/http/interceptors/success-response.interceptor';
import axios, { type AxiosRequestConfig, type AxiosResponse } from 'axios';

interface HttpClient {
  get<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>>;
}

const axiosInstance = axios.create({
  baseURL: 'https://randomuser.me/api/0.8',
  timeout: 15000,
});

axiosInstance.interceptors.request.use(requestInterceptor);

axiosInstance.interceptors.response.use(
  successResponseInterceptor as unknown as (response: AxiosResponse) => AxiosResponse,
  errorResponseInterceptor
);

export const httpClient = axiosInstance as unknown as HttpClient;
