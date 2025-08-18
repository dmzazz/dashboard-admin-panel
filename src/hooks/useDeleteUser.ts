import { BASE_URL } from "@/config";
import { deleteUser } from "@/services/api";
import { useState } from "react";
import { toast } from "react-toastify";
import { mutate } from "swr";

export const useDeleteUser = () => {
  const [isLoading, setIsLoading] = useState(false);

  const handleDeleteUser = async (id: string) => {
    setIsLoading(true);
    try {
      const result = await deleteUser(id);

      if (result.err_code) {
        toast.error(result.message);
      } else {
        toast.success(result.message);

        // Mutate list user (table dashboard)
        mutate(`${BASE_URL}/api/v1/admin`);

        // Mutate detail user (ViewUserDialog)
        mutate(`${BASE_URL}/api/v1/admin/${id}`);
      }
    } catch (error: any) {
      toast.error(error?.message || "Terjadi kesalahan");
    } finally {
      setIsLoading(false);
    }
  };

  return { handleDeleteUser, isLoading };
};
