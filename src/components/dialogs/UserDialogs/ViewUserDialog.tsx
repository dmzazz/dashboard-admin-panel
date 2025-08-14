import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useUserDetail } from "@/hooks/useUserDetail";
import { formatBirthDate } from "@/lib/utils";
import type { FC } from "react";
import { useDeleteUser } from "@/hooks/useDeleteUser";

interface ViewUserDialogProps {
  id: string;
}

const ViewUserDialog: FC<ViewUserDialogProps> = ({ id }) => {
  const { user, error, isLoading } = useUserDetail(id);
  const { handleDeleteUser } = useDeleteUser();

  return (
    <DialogContent className="p-10 sm:max-w-[425px]">
      <DialogHeader className="mb-5">
        <DialogTitle className="text-2xl">Lihat User</DialogTitle>
      </DialogHeader>

      {isLoading ? (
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
      ) : error ? (
        <p className="text-center text-red-500">Gagal memuat data.</p>
      ) : (
        <>
          {/* Photo Profile */}
          <p className="text-center font-bold">Foto Profil</p>
          <img
            src={`data:image/png;base64,${user.photo}`}
            alt="Foto Profil"
            className="mx-auto h-[112px] w-[112px] rounded-full"
          />

          {/* Biodata */}
          <div className="flex justify-between">
            <div className="w-full">
              <p className="font-bold">Nama Depan</p>
              <p>{user.first_name}</p>
            </div>
            <div className="w-full">
              <p className="font-bold">Nama Belakang</p>
              <p>{user.last_name}</p>
            </div>
          </div>
          <div className="flex justify-between">
            <div className="w-full">
              <p className="font-bold">Jenis Kelamin</p>
              <p>{user.gender}</p>
            </div>
            <div className="w-full">
              <p className="font-bold">Tanggal Lahir</p>
              <p>{formatBirthDate(user.date_of_birth)}</p>
            </div>
          </div>
          <div className="w-full">
            <p className="font-bold">Email</p>
            <p>{user.email}</p>
          </div>
          <div className="w-full">
            <p className="font-bold">No. Handphone</p>
            <p>{user.phone}</p>
          </div>
          <div className="w-full">
            <p className="font-bold">Alamat</p>
            <p>{user.address}</p>
          </div>

          <DialogFooter>
            <Button className="w-1/2 py-5">Edit</Button>
            <Button
              onClick={() => handleDeleteUser(id)}
              variant="destructive"
              className="w-1/2 py-5"
            >
              Delete
            </Button>
          </DialogFooter>
        </>
      )}
    </DialogContent>
  );
};

export default ViewUserDialog;
