import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import { ApiError, normalizeError } from "./error";

export function applyApiFieldErrors<T extends FieldValues>(
  err: unknown,
  setError: UseFormSetError<T>,
): boolean {
  const apiErr = err instanceof ApiError ? err : normalizeError(err);
  if (!apiErr.hasFieldErrors()) return false;

  for (const fe of apiErr.fieldErrors ?? []) {
    if (fe.path.length === 0) continue;
    const path = fe.path.join(".") as Path<T>;
    setError(path, { type: "server", message: fe.message });
  }
  return true;
}
