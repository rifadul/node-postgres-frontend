"use client";

import Link from "next/link";
import { MoreHorizontal } from "lucide-react";
import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DataTable } from "@/components/data-table/data-table";
import { ROUTES } from "@/constants/routes";
import { usePaginationState } from "@/hooks/use-pagination-state";
import type { User } from "@/types/user";
import { useCurrentUser } from "@/features/auth/hooks/use-current-user";
import { useUsers } from "../hooks/use-users";

interface UsersTableProps {
  onDelete?: (user: User) => void;
}

export function UsersTable({ onDelete }: UsersTableProps) {
  const { params, setPage } = usePaginationState();
  const { data, isLoading, isFetching, isError, refetch } = useUsers(params);
  const currentUser = useCurrentUser();

  const columns = useMemo<ColumnDef<User>[]>(
    () => [
      { accessorKey: "id", header: "ID", size: 80 },
      { accessorKey: "name", header: "Name" },
      { accessorKey: "email", header: "Email" },
      {
        id: "actions",
        header: () => <span className="sr-only">Actions</span>,
        size: 56,
        cell: ({ row }) => {
          const user = row.original;
          const isSelf = currentUser?.id === user.id;
          return (
            <div className="flex justify-end">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" aria-label={`Actions for ${user.name}`}>
                    <MoreHorizontal className="size-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Actions</DropdownMenuLabel>
                  <DropdownMenuItem asChild>
                    <Link href={ROUTES.USER_DETAIL(user.id)}>View</Link>
                  </DropdownMenuItem>
                  {isSelf ? (
                    <>
                      <DropdownMenuItem asChild>
                        <Link href={ROUTES.USER_EDIT(user.id)}>Edit</Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        className="text-destructive focus:text-destructive"
                        onSelect={() => onDelete?.(user)}
                      >
                        Delete
                      </DropdownMenuItem>
                    </>
                  ) : null}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          );
        },
      },
    ],
    [currentUser?.id, onDelete],
  );

  return (
    <DataTable<User>
      data={data?.items ?? []}
      columns={columns}
      isLoading={isLoading}
      isFetching={isFetching}
      isError={isError}
      onRetry={() => refetch()}
      page={params.page}
      totalPages={data?.meta.totalPages ?? 1}
      total={data?.meta.total}
      onPageChange={setPage}
      emptyTitle="No users yet"
      emptyDescription="Users you create will appear here."
      getRowId={(row) => String(row.id)}
    />
  );
}
