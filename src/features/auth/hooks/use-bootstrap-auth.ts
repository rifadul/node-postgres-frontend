"use client";

import axios from "axios";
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
        await apiClient.post("/auth/refresh-token", {}, { _skipRefresh: true });
        setStatus("authenticated");
      } catch (err) {
        const status = axios.isAxiosError(err) ? err.response?.status : undefined;
        if (status === 401 || status === 403) {
          reset();
        } else {
          setStatus("authenticated");
        }
      }
    })();
  }, []);
}
