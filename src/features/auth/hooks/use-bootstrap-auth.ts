"use client";

import { useEffect, useRef } from "react";
import { apiClient } from "@/lib/axios/client";
import { useAuthStore } from "../store/auth.store";

export function useBootstrapAuth(): void {
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    useAuthStore.persist.rehydrate();

    void (async () => {
      const { user, setStatus, reset } = useAuthStore.getState();

      if (!user) {
        setStatus("unauthenticated");
        return;
      }

      try {
        await apiClient.post("/auth/refresh-token", null, {
          _skipRefresh: true,
        });
        setStatus("authenticated");
      } catch {
        reset();
      }
    })();
  }, []);
}
