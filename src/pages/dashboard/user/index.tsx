import React, { Suspense } from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import PaginationComponents from "@/components/pagination";
import { UserTableSkeleton } from "@/components/skeleton/UserTableSkeleton";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { useUser } from "@/hooks/useUser";
import { formatUserDate } from "@/lib/utils";
import { Eye, SquarePen } from "lucide-react";
import { Link } from "react-router";

const EditUserDialog = React.lazy(
  () => import("@/components/dialogs/UserDialogs/EditUserDialog"),
);
const ViewUserDialog = React.lazy(
  () => import("@/components/dialogs/UserDialogs/ViewUserDialog"),
);

const User = () => {
  // Fetch users with pagination
  // Using custom hook to manage user data fetching and state
  const {
    users,
    offset,
    limit,
    error,
    isLoading,
    openView,
    openEdit,
    selectedUserId,
    handleOpenView,
    handleOpenEdit,
    handlePreviousPagination,
    handleNextPagination,
    currentPage,
  } = useUser();

  return (
    <>
      {/* Title */}
      <div className="flex items-center justify-between rounded-lg bg-white p-5">
        <h1 className="text-3xl font-bold">User Aktif</h1>
        <Button className="px-10">
          <Link to="/">Tambah User</Link>
        </Button>
      </div>

      {/* Table Data */}
      <div className="mt-5 rounded-lg bg-white px-2 py-5">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-center font-bold">
                Account ID
              </TableHead>
              <TableHead className="font-bold">Name</TableHead>
              <TableHead className="font-bold">Date</TableHead>
              <TableHead className="text-center font-bold">Status</TableHead>
              <TableHead className="text-center font-bold">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <UserTableSkeleton rows={limit} />
            ) : error ? (
              <TableRow>
                <TableCell className="text-center text-red-500">
                  {error.message}
                </TableCell>
              </TableRow>
            ) : users?.length === 0 ? (
              <TableRow>
                <TableCell className="text-center">
                  Data tidak tersedia
                </TableCell>
              </TableRow>
            ) : (
              users?.map((user: any, index: number) => (
                <TableRow
                  key={user._id}
                  className={`${index % 2 === 0 ? "bg-primary/10" : ""} hover:bg-primary/30`}
                >
                  <TableCell className="text-center font-medium">
                    #{offset + index + 1}
                  </TableCell>
                  <TableCell className="max-w-[180px] pr-5 font-medium break-words whitespace-normal capitalize">
                    {user.name}
                  </TableCell>
                  <TableCell className="font-medium">
                    {formatUserDate(user.date_of_birth)}
                  </TableCell>
                  <TableCell className="text-center font-medium text-green-600">
                    <span className="block w-full rounded-lg bg-green-100 py-1">
                      Registered
                    </span>
                  </TableCell>
                  <TableCell className="flex w-full items-center justify-center space-x-3 font-medium">
                    <Dialog
                      open={openView && selectedUserId === user._id}
                      onOpenChange={(isOpen) =>
                        handleOpenView(isOpen, user._id)
                      }
                    >
                      <form>
                        <DialogTrigger asChild>
                          <button className="text-primary hover:text-primary/90 mx-auto flex cursor-pointer items-center transition-colors">
                            <Eye className="me-2" />
                            Lihat
                          </button>
                        </DialogTrigger>

                        {selectedUserId && (
                          <ViewUserDialog id={selectedUserId} />
                        )}
                      </form>
                    </Dialog>
                    <Dialog
                      open={openEdit && selectedUserId === user._id}
                      onOpenChange={(isOpen) =>
                        handleOpenEdit(isOpen, user._id)
                      }
                    >
                      <form>
                        <DialogTrigger asChild>
                          <button className="text-primary hover:text-primary/90 mx-auto flex cursor-pointer items-center transition-colors">
                            <SquarePen className="me-2" />
                            Edit
                          </button>
                        </DialogTrigger>

                        {selectedUserId && (
                          <Suspense fallback={<div>Loading...</div>}>
                            <EditUserDialog id={selectedUserId} />
                          </Suspense>
                        )}
                      </form>
                    </Dialog>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        {/* Pagination */}
        <PaginationComponents
          currentPage={currentPage}
          limit={limit}
          totalItems={users?.length}
          handlePreviousPagination={handlePreviousPagination}
          handleNextPagination={handleNextPagination}
        />
      </div>
    </>
  );
};

export default User;
