import { deleteUser } from "@/services/api";
import { toast } from "react-toastify";

export const useDeleteUser = () => {
  const handleDeleteUser = async (id: string): Promise<any> => {
    try {
      const result = await deleteUser(id);

      if (result.err_code) {
        toast.error(result.message);
      } else {
        toast.success(result.message);
      }
    } catch (error: any) {
      toast.error(error);
    }
  };

  return { handleDeleteUser };
};
