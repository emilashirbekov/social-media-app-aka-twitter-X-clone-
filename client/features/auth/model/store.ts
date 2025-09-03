import { create } from 'zustand'
import { UserData } from './types';

interface AuthStore {
  user: UserData | null;
  setUser: (user: UserData | null) => void;
}

export const authStore = create<AuthStore>()((set) => ({
    user: null,
    setUser(user) {
        set((state) => ({
            ...state,
            user: user,
        }))
    },
}))