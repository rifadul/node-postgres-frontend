"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { normalizeError } from "@/lib/api/error";
import { ROUTES } from "@/constants/routes";
import { authApi } from "../api/auth.api";
import { useAuthStore } from "../store/auth.store";

export function useLogin() {
  const router = useRouter();
  const search = useSearchParams();
  const queryClient = useQueryClient();
  const setUser = useAuthStore((s) => s.setUser);

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (user) => {
      setUser(user);
      queryClient.clear();
      const redirect = search.get("redirect");
      router.replace(redirect && redirect.startsWith("/") ? redirect : ROUTES.DASHBOARD);
    },
    onError: (err) => {
      toast.error(normalizeError(err).message);
    },
  });
}
