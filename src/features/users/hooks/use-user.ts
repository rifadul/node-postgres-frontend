"use client";

import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/api/query-keys";
import { usersApi } from "../api/users.api";

export function useUser(id: number, enabled = true) {
  return useQuery({
    queryKey: queryKeys.users.detail(id),
    queryFn: () => usersApi.getById(id),
    enabled: enabled && Number.isFinite(id) && id > 0,
    staleTime: 60_000,
  });
}
