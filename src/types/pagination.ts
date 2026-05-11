import type { PaginationMeta } from "./api";

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface Paginated<T> {
  items: T[];
  meta: PaginationMeta;
}

export const DEFAULT_PAGINATION: PaginationParams = {
  page: 1,
  limit: 10,
};

export const MAX_PAGE_LIMIT = 100;
