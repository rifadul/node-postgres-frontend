"use client";

import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { normalizeError } from "@/lib/api/error";
import { authApi } from "../api/auth.api";

export function useChangePassword() {
  return useMutation({
    mutationFn: authApi.changePassword,
    onSuccess: () => {
      toast.success("Password updated.");
    },
    onError: (err) => {
      const apiErr = normalizeError(err);
      if (!apiErr.hasFieldErrors()) toast.error(apiErr.message);
    },
  });
}
