import axios from "axios";
import { env } from "@/config/env";
import type { CsrfTokenResponse } from "@/types/auth";

let csrfToken: string | null = null;
let inflight: Promise<string> | null = null;

export function getCachedCsrf(): string | null {
  return csrfToken;
}

export function clearCsrf(): void {
  csrfToken = null;
}

export async function fetchCsrf(): Promise<string> {
  if (csrfToken) return csrfToken;
  if (inflight) return inflight;

  inflight = (async () => {
    const res = await axios.get<CsrfTokenResponse>(`${env.NEXT_PUBLIC_API_URL}/auth/csrf-token`, {
      withCredentials: true,
    });
    csrfToken = res.data.csrfToken;
    return csrfToken;
  })();

  try {
    return await inflight;
  } finally {
    inflight = null;
  }
}
