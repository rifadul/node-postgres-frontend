"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/api/query-keys";
import type { PaginationParams } from "@/types/pagination";
import { usersApi } from "../api/users.api";

export function useUsers(params: PaginationParams) {
  return useQuery({
    queryKey: queryKeys.users.list(params),
    queryFn: () => usersApi.list(params),
    placeholderData: keepPreviousData,
    staleTime: 30_000,
  });
}
