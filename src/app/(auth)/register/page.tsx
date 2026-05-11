import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard, RegisterForm } from "@/features/auth";
import { ROUTES } from "@/constants/routes";

export const metadata: Metadata = { title: "Create account" };

export default function RegisterPage() {
  return (
    <AuthCard
      title="Create account"
      description="Sign up to get started."
      footer={
        <div className="w-full text-muted-foreground">
          Already have an account?{" "}
          <Link href={ROUTES.LOGIN} className="font-medium text-foreground hover:underline">
            Sign in
          </Link>
        </div>
      }
    >
      <RegisterForm />
    </AuthCard>
  );
}
