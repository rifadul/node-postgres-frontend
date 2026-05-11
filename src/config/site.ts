import { env } from "./env";

export const siteConfig = {
  name: env.NEXT_PUBLIC_APP_NAME,
  description: "Production-grade frontend for the Node/Postgres API.",
  url: env.NEXT_PUBLIC_APP_URL,
  api: env.NEXT_PUBLIC_API_URL,
  links: {
    docs: `${env.NEXT_PUBLIC_API_URL}/api-docs`,
  },
} as const;

export type SiteConfig = typeof siteConfig;
