"use client";

import { useCallback } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { DEFAULT_PAGINATION, MAX_PAGE_LIMIT, type PaginationParams } from "@/types/pagination";

interface UsePaginationStateOptions {
  defaultLimit?: number;
}

export function usePaginationState(options: UsePaginationStateOptions = {}): {
  params: PaginationParams;
  setPage: (page: number) => void;
  setLimit: (limit: number) => void;
} {
  const router = useRouter();
  const pathname = usePathname();
  const search = useSearchParams();

  const defaultLimit = options.defaultLimit ?? DEFAULT_PAGINATION.limit;

  const pageRaw = Number(search.get("page") ?? DEFAULT_PAGINATION.page);
  const limitRaw = Number(search.get("limit") ?? defaultLimit);
  const page = Number.isFinite(pageRaw) && pageRaw > 0 ? Math.floor(pageRaw) : DEFAULT_PAGINATION.page;
  const limit =
    Number.isFinite(limitRaw) && limitRaw > 0
      ? Math.min(Math.floor(limitRaw), MAX_PAGE_LIMIT)
      : defaultLimit;

  const update = useCallback(
    (next: Partial<PaginationParams>) => {
      const params = new URLSearchParams(search.toString());
      const nextPage = next.page ?? page;
      const nextLimit = next.limit ?? limit;
      if (nextPage === DEFAULT_PAGINATION.page) params.delete("page");
      else params.set("page", String(nextPage));
      if (nextLimit === defaultLimit) params.delete("limit");
      else params.set("limit", String(nextLimit));
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [router, pathname, search, page, limit, defaultLimit],
  );

  const setPage = useCallback((next: number) => update({ page: next }), [update]);
  const setLimit = useCallback((next: number) => update({ limit: next, page: 1 }), [update]);

  return { params: { page, limit }, setPage, setLimit };
}
