import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { AppShell } from "@/components/layout/app-shell";
import { ROUTES } from "@/constants/routes";

export default async function AppGroupLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const hasSession =
    cookieStore.has("accessToken") || cookieStore.has("refreshToken");
  if (!hasSession) redirect(ROUTES.LOGIN);

  return <AppShell>{children}</AppShell>;
}
