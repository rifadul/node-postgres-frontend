import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { AuthCard, ResetPasswordForm } from "@/features/auth";
import { ROUTES } from "@/constants/routes";

export const metadata: Metadata = { title: "Reset password" };

export default function ResetPasswordPage() {
  return (
    <AuthCard
      title="Reset password"
      description="Choose a new password for your account."
      footer={
        <div className="w-full text-muted-foreground">
          <Link href={ROUTES.LOGIN} className="font-medium text-foreground hover:underline">
            Back to sign in
          </Link>
        </div>
      }
    >
      <Suspense fallback={null}>
        <ResetPasswordForm />
      </Suspense>
    </AuthCard>
  );
}
