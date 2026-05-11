import type { AxiosInstance } from "axios";

let inflight: Promise<void> | null = null;

export async function refreshSession(client: AxiosInstance): Promise<void> {
  if (inflight) return inflight;

  inflight = (async () => {
    await client.post("/auth/refresh-token", null, { _skipRefresh: true });
  })();

  try {
    await inflight;
  } finally {
    inflight = null;
  }
}
