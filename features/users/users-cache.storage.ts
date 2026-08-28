import type { User } from '@/features/users/user.interface';
import AsyncStorage from '@react-native-async-storage/async-storage';

const USERS_CACHE_KEY = 'users-cache';

export const saveUsersCache = async (users: User[]): Promise<void> =>
  AsyncStorage.setItem(USERS_CACHE_KEY, JSON.stringify(users));

export const readUsersCache = async (): Promise<User[] | null> => {
  const cachedUsers = await AsyncStorage.getItem(USERS_CACHE_KEY);

  if (!cachedUsers) return null;

  return JSON.parse(cachedUsers) as User[];
};
