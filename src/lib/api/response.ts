import type { AxiosResponse } from "axios";
import type { ApiEnvelope, PaginationMeta } from "@/types/api";
import type { Paginated } from "@/types/pagination";
import { ApiError } from "./error";

export function unwrap<T>(res: AxiosResponse<ApiEnvelope<T>>): T {
  const body = res.data;
  if (body.success) return body.data;
  throw new ApiError(body.message, res.status, body.code, body.errors);
}

export function unwrapPaginated<T>(res: AxiosResponse<ApiEnvelope<T[]>>): Paginated<T> {
  const body = res.data;
  if (!body.success) {
    throw new ApiError(body.message, res.status, body.code, body.errors);
  }
  const meta: PaginationMeta = body.meta ?? {
    page: 1,
    limit: body.data.length,
    total: body.data.length,
    totalPages: 1,
  };
  return { items: body.data, meta };
}
