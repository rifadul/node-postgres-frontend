import axios, {
  AxiosHeaders,
  type AxiosError,
  type AxiosRequestConfig,
  type InternalAxiosRequestConfig,
} from "axios";
import { env } from "@/config/env";
import { clearCsrf, fetchCsrf, getCachedCsrf } from "./csrf";
import { refreshSession } from "./refresh";

declare module "axios" {
  export interface AxiosRequestConfig {
    _retry?: boolean;
    _skipRefresh?: boolean;
    _skipCsrf?: boolean;
  }
}

const MUTATING_METHODS = new Set(["post", "put", "patch", "delete"]);
const AUTH_EXPIRED_EVENT = "auth:expired";

export const AUTH_EXPIRED = AUTH_EXPIRED_EVENT;

export const apiClient = axios.create({
  baseURL: env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
  timeout: 15_000,
  headers: { "Content-Type": "application/json" },
});

apiClient.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
  const method = (config.method ?? "get").toLowerCase();
  if (MUTATING_METHODS.has(method) && !config._skipCsrf) {
    const token = getCachedCsrf() ?? (await fetchCsrf());
    const headers = AxiosHeaders.from(config.headers);
    headers.set("X-CSRF-Token", token);
    config.headers = headers;
  }
  return config;
});

apiClient.interceptors.response.use(
  (res) => res,
  async (error: AxiosError) => {
    const original = error.config as InternalAxiosRequestConfig | undefined;
    if (!original) throw error;

    const status = error.response?.status;
    const code = (error.response?.data as { code?: string } | undefined)?.code;

    if (status === 403 && code === "EBADCSRFTOKEN" && !original._retry) {
      original._retry = true;
      clearCsrf();
      const token = await fetchCsrf();
      const headers = AxiosHeaders.from(original.headers);
      headers.set("X-CSRF-Token", token);
      original.headers = headers;
      return apiClient(original);
    }

    const url = original.url ?? "";
    const isAuthEndpoint = url === "/auth/login" || url === "/auth/refresh-token";

    if (status === 401 && !original._retry && !original._skipRefresh && !isAuthEndpoint) {
      original._retry = true;
      try {
        await refreshSession(apiClient);
        return apiClient(original);
      } catch (refreshErr) {
        const refreshStatus = axios.isAxiosError(refreshErr)
          ? refreshErr.response?.status
          : undefined;
        if (
          typeof window !== "undefined" &&
          (refreshStatus === 401 || refreshStatus === 403)
        ) {
          window.dispatchEvent(new CustomEvent(AUTH_EXPIRED_EVENT));
        }
        throw refreshErr;
      }
    }

    throw error;
  },
);

export function rawRequest<T>(config: AxiosRequestConfig) {
  return axios.request<T>({ ...config, withCredentials: true });
}
