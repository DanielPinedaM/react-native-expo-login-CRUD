import { handleForbiddenError } from '@/core/http/handlers/forbidden-error.handler';
import { handleNetworkError } from '@/core/http/handlers/network-error.handler';
import { handleNotFoundError } from '@/core/http/handlers/not-found-error.handler';
import { handleServerError } from '@/core/http/handlers/server-error.handler';
import { handleTooManyRequestsError } from '@/core/http/handlers/too-many-requests-error.handler';
import { handleUnauthenticatedError } from '@/core/http/handlers/unauthenticated-error.handler';

export const handleHttpError = (status: number, url: string): void => {
  if (status === 0) return handleNetworkError(url);

  if (status === 401) return handleUnauthenticatedError(url);

  if (status === 403) return handleForbiddenError(url);

  if (status === 404) return handleNotFoundError(url);

  if (status === 429) return handleTooManyRequestsError(url);

  if (status >= 500) return handleServerError(url);
};
