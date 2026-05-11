import type { ApiErrorCode } from "@/types/api";

export const ERROR_MESSAGES: Record<ApiErrorCode, string> = {
  USER_NOT_FOUND: "User not found.",
  EMAIL_ALREADY_EXISTS: "An account with that email already exists.",
  VALIDATION_ERROR: "Please fix the highlighted fields.",
  INVALID_USER_ID: "Invalid user id.",
  INVALID_REQUEST: "Invalid request.",
  MISSING_REQUIRED_FIELDS: "Missing required fields.",
  UNAUTHORIZED: "Please sign in to continue.",
  FORBIDDEN: "You don't have permission to do that.",
  INVALID_TOKEN: "Your session is invalid. Please sign in again.",
  TOKEN_EXPIRED: "Your session has expired. Please sign in again.",
  RESOURCE_NOT_FOUND: "Resource not found.",
  RESOURCE_ALREADY_EXISTS: "Resource already exists.",
  DATABASE_ERROR: "Something went wrong on our end. Please try again.",
  INTERNAL_ERROR: "Something went wrong. Please try again.",
  EBADCSRFTOKEN: "Your session token is stale. Please retry.",
};
