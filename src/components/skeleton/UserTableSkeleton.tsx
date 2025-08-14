import { Skeleton } from "@/components/ui/skeleton";
import { TableCell, TableRow } from "@/components/ui/table";
import type { FC } from "react";

interface UserTableSkeletonProps {
  rows?: number;
}

export const UserTableSkeleton: FC<UserTableSkeletonProps> = ({ rows }) => {
  return (
    <>
      {Array.from({ length: rows || 5 }).map((_, index) => (
        <TableRow
          key={index}
          className={index % 2 === 0 ? "bg-primary/10" : ""}
        >
          <TableCell className="text-center">
            <Skeleton className="mx-auto h-5 w-10 rounded" />
          </TableCell>
          <TableCell>
            <Skeleton className="h-5 w-40 rounded" />
          </TableCell>
          <TableCell>
            <Skeleton className="h-5 w-28 rounded" />
          </TableCell>
          <TableCell className="text-center">
            <Skeleton className="mx-auto h-6 w-24 rounded-lg" />
          </TableCell>
          <TableCell className="flex items-center justify-center space-x-3">
            <Skeleton className="h-8 w-16 rounded" />
            <Skeleton className="h-8 w-16 rounded" />
          </TableCell>
        </TableRow>
      ))}
    </>
  );
};
