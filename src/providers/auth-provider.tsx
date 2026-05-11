"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { AUTH_EXPIRED } from "@/lib/axios/client";
import { ROUTES } from "@/constants/routes";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { useBootstrapAuth } from "@/features/auth/hooks/use-bootstrap-auth";

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  useBootstrapAuth();

  const router = useRouter();
  const queryClient = useQueryClient();
  const reset = useAuthStore((s) => s.reset);

  useEffect(() => {
    function onExpired() {
      reset();
      queryClient.clear();
      router.replace(ROUTES.LOGIN);
    }

    window.addEventListener(AUTH_EXPIRED, onExpired);
    return () => window.removeEventListener(AUTH_EXPIRED, onExpired);
  }, [reset, router, queryClient]);

  return <>{children}</>;
}
