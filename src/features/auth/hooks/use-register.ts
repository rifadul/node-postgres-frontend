"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { normalizeError } from "@/lib/api/error";
import { ROUTES } from "@/constants/routes";
import { authApi } from "../api/auth.api";

export function useRegister() {
  const router = useRouter();

  return useMutation({
    mutationFn: authApi.register,
    onSuccess: () => {
      toast.success("Account created. Please sign in.");
      router.replace(ROUTES.LOGIN);
    },
    onError: (err) => {
      const apiErr = normalizeError(err);
      if (!apiErr.hasFieldErrors()) toast.error(apiErr.message);
    },
  });
}
