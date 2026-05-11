"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { normalizeError } from "@/lib/api/error";
import { queryKeys } from "@/lib/api/query-keys";
import { usersApi } from "../api/users.api";

export function useDeleteUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => usersApi.softDelete(id),
    onSuccess: (deleted) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.users.lists() });
      queryClient.removeQueries({ queryKey: queryKeys.users.detail(deleted.id) });
      toast.success("User deleted.");
    },
    onError: (err) => {
      toast.error(normalizeError(err).message);
    },
  });
}

export function useRestoreUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => usersApi.restore(id),
    onSuccess: (restored) => {
      queryClient.setQueryData(queryKeys.users.detail(restored.id), restored);
      queryClient.invalidateQueries({ queryKey: queryKeys.users.lists() });
      toast.success("User restored.");
    },
    onError: (err) => {
      toast.error(normalizeError(err).message);
    },
  });
}
