export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  FORGOT_PASSWORD: "/forgot-password",
  RESET_PASSWORD: "/reset-password",
  DASHBOARD: "/dashboard",
  USERS: "/users",
  USER_DETAIL: (id: number | string) => `/users/${id}` as const,
  USER_EDIT: (id: number | string) => `/users/${id}/edit` as const,
  SETTINGS_PROFILE: "/settings/profile",
  SETTINGS_SECURITY: "/settings/security",
} as const;

export const PUBLIC_PATHS = new Set<string>([ROUTES.HOME, "/about"]);

export const AUTH_PATHS = new Set<string>([
  ROUTES.LOGIN,
  ROUTES.REGISTER,
  ROUTES.FORGOT_PASSWORD,
  ROUTES.RESET_PASSWORD,
]);
