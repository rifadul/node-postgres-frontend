import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { AuthCard, LoginForm } from "@/features/auth";
import { ROUTES } from "@/constants/routes";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <AuthCard
      title="Sign in"
      description="Welcome back. Enter your credentials to continue."
      footer={
        <div className="flex w-full items-center justify-between text-muted-foreground">
          <Link href={ROUTES.FORGOT_PASSWORD} className="hover:text-foreground hover:underline">
            Forgot password?
          </Link>
          <Link href={ROUTES.REGISTER} className="hover:text-foreground hover:underline">
            Create account
          </Link>
        </div>
      }
    >
      <Suspense fallback={null}>
        <LoginForm />
      </Suspense>
    </AuthCard>
  );
}
