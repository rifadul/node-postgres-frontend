import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import { siteConfig } from "@/config/site";

export default function LandingPage() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col items-center justify-center gap-6 px-6 py-16 text-center">
      <span className="rounded-full border px-3 py-1 text-xs font-medium text-muted-foreground">
        v0.1 · scaffold
      </span>
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
        {siteConfig.name}
      </h1>
      <p className="max-w-xl text-base text-muted-foreground">
        {siteConfig.description}
      </p>
      <div className="flex gap-3">
        <Link
          href={ROUTES.LOGIN}
          className="inline-flex h-10 items-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          Sign in
        </Link>
        <Link
          href={ROUTES.REGISTER}
          className="inline-flex h-10 items-center rounded-md border px-5 text-sm font-medium hover:bg-accent"
        >
          Create account
        </Link>
      </div>
    </main>
  );
}
