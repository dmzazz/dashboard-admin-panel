import { Skeleton } from "../ui/skeleton";
import { DialogFooter } from "../ui/dialog";


const ViewUserDialogSkeleton = () => {
  return (
    <>
      {/* Photo Profile Skeleton */}
      <Skeleton className="mx-auto h-[112px] w-[112px] rounded-full" />

      {/* Biodata Skeleton */}
      <div className="mt-6 flex justify-between gap-4">
        <div className="w-full space-y-2">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-full" />
        </div>
        <div className="w-full space-y-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-full" />
        </div>
      </div>

      <div className="mt-4 flex justify-between gap-4">
        <div className="w-full space-y-2">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-4 w-full" />
        </div>
        <div className="w-full space-y-2">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-4 w-full" />
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-4 w-full" />
      </div>

      <div className="mt-4 space-y-2">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-4 w-full" />
      </div>

      <div className="mt-4 space-y-2">
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-4 w-full" />
      </div>

      <DialogFooter className="mt-6">
        <Skeleton className="h-10 w-full" />
      </DialogFooter>
    </>
  );
};

export default ViewUserDialogSkeleton;
