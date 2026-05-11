import type { User } from "./user";

export type AuthStatus = "loading" | "authenticated" | "unauthenticated";

export interface AuthSession {
  user: User | null;
  status: AuthStatus;
}

export interface CsrfTokenResponse {
  csrfToken: string;
}
