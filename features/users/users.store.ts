import type { User } from '@/features/users/user.interface';
import { create } from 'zustand';

interface UsersState {
  users: User[];
  setUsers: (users: User[]) => void;
}

export const useUsersStore = create<UsersState>((set) => ({
  users: [],
  setUsers: (users: User[]) => set({ users }),
}));
