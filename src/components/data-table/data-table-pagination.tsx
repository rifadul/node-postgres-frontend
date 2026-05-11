"use client";

import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DataTablePaginationProps {
  page: number;
  totalPages: number;
  total?: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
}

export function DataTablePagination({
  page,
  totalPages,
  total,
  onPageChange,
  disabled,
}: DataTablePaginationProps) {
  const safeTotalPages = Math.max(totalPages, 1);
  const canPrev = page > 1 && !disabled;
  const canNext = page < safeTotalPages && !disabled;

  return (
    <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
      <p className="text-xs text-muted-foreground">
        Page <span className="font-medium text-foreground">{page}</span> of{" "}
        <span className="font-medium text-foreground">{safeTotalPages}</span>
        {typeof total === "number" ? (
          <>
            {" · "}
            <span className="font-medium text-foreground">{total}</span> total
          </>
        ) : null}
      </p>
      <div className="flex items-center gap-1">
        <Button
          variant="outline"
          size="icon"
          aria-label="First page"
          onClick={() => onPageChange(1)}
          disabled={!canPrev}
        >
          <ChevronsLeft className="size-4" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          aria-label="Previous page"
          onClick={() => onPageChange(page - 1)}
          disabled={!canPrev}
        >
          <ChevronLeft className="size-4" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          aria-label="Next page"
          onClick={() => onPageChange(page + 1)}
          disabled={!canNext}
        >
          <ChevronRight className="size-4" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          aria-label="Last page"
          onClick={() => onPageChange(safeTotalPages)}
          disabled={!canNext}
        >
          <ChevronsRight className="size-4" />
        </Button>
      </div>
    </div>
  );
}
