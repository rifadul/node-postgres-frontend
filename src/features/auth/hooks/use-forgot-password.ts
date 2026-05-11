"use client";

import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { normalizeError } from "@/lib/api/error";
import { authApi } from "../api/auth.api";

export function useForgotPassword() {
  return useMutation({
    mutationFn: authApi.forgotPassword,
    onSuccess: () => {
      toast.success("If an account exists, a reset link has been sent.");
    },
    onError: (err) => {
      toast.error(normalizeError(err).message);
    },
  });
}
