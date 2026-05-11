import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { UserDetail } from "@/features/users";

export const metadata: Metadata = { title: "User" };

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function UserDetailPage({ params }: PageProps) {
  const { id } = await params;
  const userId = Number(id);
  if (!Number.isInteger(userId) || userId <= 0) notFound();

  return (
    <Container size="md">
      <UserDetail userId={userId} />
    </Container>
  );
}
