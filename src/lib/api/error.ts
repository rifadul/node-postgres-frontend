import { isAxiosError } from "axios";
import type { ApiErrorCode, ApiFieldError } from "@/types/api";

export type NormalizedErrorCode = ApiErrorCode | "NETWORK_ERROR" | "TIMEOUT" | "UNKNOWN";

export class ApiError extends Error {
  readonly status: number;
  readonly code: NormalizedErrorCode;
  readonly fieldErrors?: ApiFieldError[];

  constructor(
    message: string,
    status: number,
    code: NormalizedErrorCode,
    fieldErrors?: ApiFieldError[],
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    if (fieldErrors) this.fieldErrors = fieldErrors;
    Object.setPrototypeOf(this, ApiError.prototype);
  }

  hasFieldErrors(): boolean {
    return Array.isArray(this.fieldErrors) && this.fieldErrors.length > 0;
  }
}

export function normalizeError(err: unknown): ApiError {
  if (err instanceof ApiError) return err;

  if (isAxiosError(err)) {
    if (err.code === "ECONNABORTED") {
      return new ApiError("Request timed out. Please try again.", 0, "TIMEOUT");
    }
    if (!err.response) {
      return new ApiError(
        "Network error. Check your connection and try again.",
        0,
        "NETWORK_ERROR",
      );
    }
    const { status, data } = err.response;
    const body = data as
      | { message?: string; code?: ApiErrorCode; errors?: ApiFieldError[] }
      | string
      | undefined;

    if (typeof body === "string") {
      return new ApiError(body || err.message, status, "INTERNAL_ERROR");
    }

    return new ApiError(
      body?.message ?? err.message ?? "Request failed",
      status,
      body?.code ?? "UNKNOWN",
      body?.errors,
    );
  }

  if (err instanceof Error) {
    return new ApiError(err.message, 0, "UNKNOWN");
  }

  return new ApiError("Unknown error", 0, "UNKNOWN");
}
