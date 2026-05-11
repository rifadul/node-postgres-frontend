export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiFieldError {
  path: (string | number)[];
  message: string;
}

export interface ApiSuccess<T> {
  success: true;
  message: string;
  data: T;
  meta?: PaginationMeta;
}

export interface ApiFailure {
  success: false;
  message: string;
  code: ApiErrorCode;
  errors?: ApiFieldError[];
}

export type ApiEnvelope<T> = ApiSuccess<T> | ApiFailure;

export type ApiErrorCode =
  | "USER_NOT_FOUND"
  | "EMAIL_ALREADY_EXISTS"
  | "VALIDATION_ERROR"
  | "INVALID_USER_ID"
  | "INVALID_REQUEST"
  | "MISSING_REQUIRED_FIELDS"
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "INVALID_TOKEN"
  | "TOKEN_EXPIRED"
  | "RESOURCE_NOT_FOUND"
  | "RESOURCE_ALREADY_EXISTS"
  | "DATABASE_ERROR"
  | "INTERNAL_ERROR"
  | "EBADCSRFTOKEN";
