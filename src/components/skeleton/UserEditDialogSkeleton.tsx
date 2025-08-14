import {
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";

export const UserEditDialogSkeleton = () => {
  return (
    <DialogContent className="p-10 sm:max-w-[464px]">
      <DialogHeader className="mb-5">
        <DialogTitle className="text-2xl">
          <Skeleton className="h-6 w-40" />
        </DialogTitle>
      </DialogHeader>

      <div className="space-y-8">
        <div className="flex space-x-4">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
        <div className="flex space-x-4">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <div className="flex space-x-4">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
    </DialogContent>
  );
};
