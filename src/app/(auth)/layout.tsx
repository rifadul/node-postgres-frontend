import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import { siteConfig } from "@/config/site";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-muted/30">
      <header className="px-6 py-4">
        <Link href={ROUTES.HOME} className="text-sm font-semibold">
          {siteConfig.name}
        </Link>
      </header>
      <main className="flex flex-1 items-center justify-center p-4">{children}</main>
      <footer className="px-6 py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {siteConfig.name}
      </footer>
    </div>
  );
}
