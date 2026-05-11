import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard, ForgotPasswordForm } from "@/features/auth";
import { ROUTES } from "@/constants/routes";

export const metadata: Metadata = { title: "Forgot password" };

export default function ForgotPasswordPage() {
  return (
    <AuthCard
      title="Forgot password"
      description="Enter your email and we'll send you a reset link."
      footer={
        <div className="w-full text-muted-foreground">
          Remembered it?{" "}
          <Link href={ROUTES.LOGIN} className="font-medium text-foreground hover:underline">
            Sign in
          </Link>
        </div>
      }
    >
      <ForgotPasswordForm />
    </AuthCard>
  );
}
