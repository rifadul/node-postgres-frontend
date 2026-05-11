"use client";

import {
  selectIsAuthenticated,
  selectStatus,
  selectUser,
  useAuthStore,
} from "../store/auth.store";

export function useCurrentUser() {
  return useAuthStore(selectUser);
}

export function useAuthStatus() {
  return useAuthStore(selectStatus);
}

export function useIsAuthenticated() {
  return useAuthStore(selectIsAuthenticated);
}
