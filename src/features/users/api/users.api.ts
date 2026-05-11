import { apiClient } from "@/lib/axios/client";
import { unwrap, unwrapPaginated } from "@/lib/api/response";
import type { ApiEnvelope } from "@/types/api";
import type { Paginated, PaginationParams } from "@/types/pagination";
import type { User } from "@/types/user";
import type { UserPatchInput, UserUpdateInput } from "../schemas/users.schemas";

export const usersApi = {
  async list(params: PaginationParams): Promise<Paginated<User>> {
    const res = await apiClient.get<ApiEnvelope<User[]>>("/users", { params });
    return unwrapPaginated(res);
  },

  async getById(id: number): Promise<User> {
    const res = await apiClient.get<ApiEnvelope<User>>(`/users/${id}`);
    return unwrap(res);
  },

  async update(id: number, input: UserUpdateInput): Promise<User> {
    const res = await apiClient.put<ApiEnvelope<User>>(`/users/${id}`, input);
    return unwrap(res);
  },

  async patch(id: number, input: UserPatchInput): Promise<User> {
    const res = await apiClient.patch<ApiEnvelope<User>>(`/users/${id}`, input);
    return unwrap(res);
  },

  async softDelete(id: number): Promise<User> {
    const res = await apiClient.delete<ApiEnvelope<User>>(`/users/${id}`);
    return unwrap(res);
  },

  async restore(id: number): Promise<User> {
    const res = await apiClient.patch<ApiEnvelope<User>>(`/users/${id}/restore`);
    return unwrap(res);
  },
};
