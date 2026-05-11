"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { normalizeError } from "@/lib/api/error";
import { queryKeys } from "@/lib/api/query-keys";
import type { User } from "@/types/user";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { usersApi } from "../api/users.api";
import type { UserUpdateInput } from "../schemas/users.schemas";

interface UpdateContext {
  previous?: User;
}

export function useUpdateUser(id: number) {
  const queryClient = useQueryClient();
  const setAuthUser = useAuthStore((s) => s.setUser);
  const currentUser = useAuthStore((s) => s.user);

  return useMutation<User, unknown, UserUpdateInput, UpdateContext>({
    mutationFn: (input) => usersApi.update(id, input),

    onMutate: async (next) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.users.detail(id) });
      const previous = queryClient.getQueryData<User>(queryKeys.users.detail(id));
      if (previous) {
        queryClient.setQueryData<User>(queryKeys.users.detail(id), { ...previous, ...next });
      }
      return { previous };
    },

    onError: (err, _vars, ctx) => {
      if (ctx?.previous) {
        queryClient.setQueryData(queryKeys.users.detail(id), ctx.previous);
      }
      const apiErr = normalizeError(err);
      if (!apiErr.hasFieldErrors()) toast.error(apiErr.message);
    },

    onSuccess: (updated) => {
      queryClient.setQueryData(queryKeys.users.detail(id), updated);
      queryClient.invalidateQueries({ queryKey: queryKeys.users.lists() });
      if (currentUser?.id === updated.id) {
        setAuthUser(updated);
      }
      toast.success("User updated.");
    },
  });
}
