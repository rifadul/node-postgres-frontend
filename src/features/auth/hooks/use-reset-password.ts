"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { normalizeError } from "@/lib/api/error";
import { ROUTES } from "@/constants/routes";
import { authApi } from "../api/auth.api";

export function useResetPassword() {
  const router = useRouter();

  return useMutation({
    mutationFn: authApi.resetPassword,
    onSuccess: () => {
      toast.success("Password reset. Please sign in.");
      router.replace(ROUTES.LOGIN);
    },
    onError: (err) => {
      toast.error(normalizeError(err).message);
    },
  });
}
