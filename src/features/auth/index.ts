export { authApi } from "./api/auth.api";

export {
  selectIsAuthenticated,
  selectStatus,
  selectUser,
  useAuthStore,
} from "./store/auth.store";

export {
  ChangePasswordSchema,
  ForgotPasswordSchema,
  LoginSchema,
  RegisterSchema,
  ResetPasswordSchema,
  type ChangePasswordInput,
  type ForgotPasswordInput,
  type LoginInput,
  type RegisterInput,
  type ResetPasswordInput,
} from "./schemas/auth.schemas";

export { useAuthStatus, useCurrentUser, useIsAuthenticated } from "./hooks/use-current-user";
export { useBootstrapAuth } from "./hooks/use-bootstrap-auth";
export { useLogin } from "./hooks/use-login";
export { useLogout } from "./hooks/use-logout";
export { useRegister } from "./hooks/use-register";
export { useForgotPassword } from "./hooks/use-forgot-password";
export { useResetPassword } from "./hooks/use-reset-password";
export { useChangePassword } from "./hooks/use-change-password";

export { AuthCard } from "./components/auth-card";
export { LoginForm } from "./components/login-form";
export { RegisterForm } from "./components/register-form";
export { ForgotPasswordForm } from "./components/forgot-password-form";
export { ResetPasswordForm } from "./components/reset-password-form";
export { ChangePasswordForm } from "./components/change-password-form";
export { UserMenu } from "./components/user-menu";
