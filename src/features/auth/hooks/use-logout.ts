"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { normalizeError } from "@/lib/api/error";
import { ROUTES } from "@/constants/routes";
import { authApi } from "../api/auth.api";
import { useAuthStore } from "../store/auth.store";

export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const reset = useAuthStore((s) => s.reset);

  return useMutation({
    mutationFn: authApi.logout,
    onSettled: () => {
      reset();
      queryClient.clear();
      router.replace(ROUTES.LOGIN);
    },
    onError: (err) => {
      toast.error(normalizeError(err).message);
    },
  });
}
