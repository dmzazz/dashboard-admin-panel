import ViewUserDialogSkeleton from "@/components/skeleton/ViewUserDialogSkeleton";
import { Button } from "@/components/ui/button";
import {
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useDeleteUser } from "@/hooks/useDeleteUser";
import { useUserDetail } from "@/hooks/useUserDetail";
import { formatBirthDate } from "@/lib/utils";
import type { FC } from "react";

interface ViewUserDialogProps {
  id: string;
}

const ViewUserDialog: FC<ViewUserDialogProps> = ({ id }) => {
  const { user, error, isLoading } = useUserDetail(id);
  const { handleDeleteUser, isLoading: isDeleting } = useDeleteUser();

  return (
    <DialogContent className="p-10 sm:max-w-[425px]">
      <DialogHeader className="mb-5">
        <DialogTitle className="text-2xl">Lihat User</DialogTitle>
      </DialogHeader>

      {isLoading ? (
        <>
          <ViewUserDialogSkeleton />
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
              disabled={isDeleting}
            >
              {isDeleting ? (
                <>
                  <svg
                    className="mr-3 -ml-1 size-5 animate-spin text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      stroke-width="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Deleting...
                </>
              ) : (
                "Delete"
              )}
            </Button>
          </DialogFooter>
        </>
      )}
    </DialogContent>
  );
};

export default ViewUserDialog;
