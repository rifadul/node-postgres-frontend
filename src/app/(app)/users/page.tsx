import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/layout/container";
import { UsersPageShell } from "@/features/users";

export const metadata: Metadata = { title: "Users" };

export default function UsersPage() {
  return (
    <Container>
      <header className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight">Users</h1>
        <p className="text-sm text-muted-foreground">Manage application users.</p>
      </header>
      <Suspense fallback={null}>
        <UsersPageShell />
      </Suspense>
    </Container>
  );
}
