"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorState } from "@/components/feedback/error-state";
import { ROUTES } from "@/constants/routes";
import { useCurrentUser } from "@/features/auth/hooks/use-current-user";
import { useUser } from "../hooks/use-user";

interface UserDetailProps {
  userId: number;
}

export function UserDetail({ userId }: UserDetailProps) {
  const { data: user, isLoading, isError, refetch } = useUser(userId);
  const currentUser = useCurrentUser();
  const isSelf = currentUser?.id === userId;

  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-3">
        <div>
          <CardTitle>
            {isLoading ? <Skeleton className="h-6 w-40" /> : user?.name}
          </CardTitle>
          <CardDescription>
            {isLoading ? <Skeleton className="mt-1 h-4 w-56" /> : user?.email}
          </CardDescription>
        </div>
        {isSelf && user ? (
          <Button asChild variant="outline" size="sm">
            <Link href={ROUTES.USER_EDIT(user.id)}>Edit</Link>
          </Button>
        ) : null}
      </CardHeader>
      <CardContent>
        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-muted-foreground">User ID</dt>
            <dd className="font-medium">
              {isLoading ? <Skeleton className="h-4 w-12" /> : user?.id}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Name</dt>
            <dd className="font-medium">
              {isLoading ? <Skeleton className="h-4 w-32" /> : user?.name}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-muted-foreground">Email</dt>
            <dd className="font-medium">
              {isLoading ? <Skeleton className="h-4 w-48" /> : user?.email}
            </dd>
          </div>
        </dl>
      </CardContent>
    </Card>
  );
}
