import { createJwt, readUsernameFromJwt } from '@/features/auth/jwt.service';
import { readToken, removeToken, saveToken } from '@/features/auth/token.storage';
import { create } from 'zustand';

interface AuthState {
  username: string | null;
  isRestoringSession: boolean;
  restoreSession: () => Promise<void>;
  signIn: (username: string) => Promise<void>;
  signOut: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  username: null,
  isRestoringSession: true,
  restoreSession: async () => {
    const token = await readToken();

    if (!token) {
      set({ username: null, isRestoringSession: false });

      return;
    }

    const username = await readUsernameFromJwt(token);

    if (!username) {
      await removeToken();
      set({ username: null, isRestoringSession: false });

      return;
    }

    set({ username, isRestoringSession: false });
  },
  signIn: async (username: string) => {
    const token = await createJwt(username);

    await saveToken(token);
    set({ username });
  },
  signOut: async () => {
    await removeToken();
    set({ username: null });
  },
}));
