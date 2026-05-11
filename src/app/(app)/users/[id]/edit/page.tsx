import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { UserEditForm } from "@/features/users";

export const metadata: Metadata = { title: "Edit user" };

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function UserEditPage({ params }: PageProps) {
  const { id } = await params;
  const userId = Number(id);
  if (!Number.isInteger(userId) || userId <= 0) notFound();

  return (
    <Container size="sm">
      <Card>
        <CardHeader>
          <CardTitle>Edit user</CardTitle>
          <CardDescription>Only the account owner can edit these fields.</CardDescription>
        </CardHeader>
        <CardContent>
          <UserEditForm userId={userId} />
        </CardContent>
      </Card>
    </Container>
  );
}
