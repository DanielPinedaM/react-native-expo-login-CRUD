import type { User } from '@/features/users/user.interface';

export const findUserByCredentials = (
  users: User[],
  username: string,
  password: string
): User | undefined =>
  users.find((user) => user.username === username && user.password === password);
