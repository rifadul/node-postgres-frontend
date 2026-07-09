import { apiClient } from "@/lib/axios/client";
import { clearCsrf } from "@/lib/axios/csrf";
import { unwrap } from "@/lib/api/response";
import type { ApiEnvelope } from "@/types/api";
import type { User } from "@/types/user";
import type {
  ChangePasswordInput,
  ForgotPasswordInput,
  LoginInput,
  RegisterInput,
  ResetPasswordInput,
} from "../schemas/auth.schemas";

export const authApi = {
  async login(input: LoginInput): Promise<User> {
    const res = await apiClient.post<ApiEnvelope<{ user: User }>>("/auth/login", input);
    return unwrap(res).user;
  },

  async register(input: RegisterInput): Promise<User> {
    const res = await apiClient.post<ApiEnvelope<{ user: User }>>("/auth/register", input);
    return unwrap(res).user;
  },

  async logout(): Promise<void> {
    await apiClient.post<ApiEnvelope<null>>("/auth/logout", {});
    clearCsrf();
  },

  async changePassword(input: ChangePasswordInput): Promise<void> {
    const { confirmPassword: _confirm, ...payload } = input;
    void _confirm;
    await apiClient.post<ApiEnvelope<null>>("/auth/change-password", payload);
  },

  async forgotPassword(input: ForgotPasswordInput): Promise<void> {
    await apiClient.post<ApiEnvelope<null>>("/auth/forgot-password", input);
  },

  async resetPassword(input: ResetPasswordInput): Promise<void> {
    const { confirmPassword: _confirm, ...payload } = input;
    void _confirm;
    await apiClient.post<ApiEnvelope<null>>("/auth/reset-password", payload);
  },
};
