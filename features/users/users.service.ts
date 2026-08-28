import { httpClient } from '@/core/http/http-client';
import type { RandomUserResponse, User } from '@/features/users/user.interface';

export const USERS_PER_PAGE = 10;

export const getUsers = async (): Promise<User[] | null> => {
  const { success, status, message, data } = await httpClient.get<RandomUserResponse>(
    `/?results=${USERS_PER_PAGE}`
  );

  if (!success) {
    console.error('❌ [users.service.ts] getUsers: ', { success, status, message });

    return null;
  }

  return data.results.map((result) => result.user);
};
