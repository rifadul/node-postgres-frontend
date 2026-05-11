import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { AuthStatus } from "@/types/auth";
import type { User } from "@/types/user";

interface AuthState {
  user: User | null;
  status: AuthStatus;
  setUser: (user: User | null) => void;
  setStatus: (status: AuthStatus) => void;
  reset: () => void;
}

const STORAGE_KEY = "auth.user";

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      status: "loading",
      setUser: (user) => set({ user, status: user ? "authenticated" : "unauthenticated" }),
      setStatus: (status) => set({ status }),
      reset: () => set({ user: null, status: "unauthenticated" }),
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ user: state.user }),
      skipHydration: true,
    },
  ),
);

export const selectUser = (s: AuthState) => s.user;
export const selectStatus = (s: AuthState) => s.status;
export const selectIsAuthenticated = (s: AuthState) => s.status === "authenticated";
