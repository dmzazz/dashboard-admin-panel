import { BASE_URL } from "@/config";
import { getAuthToken } from "@/lib/auth";

export const useUserUpdate = async (id: string) => {
  const token = getAuthToken();

  const response = await fetch(`${BASE_URL}/api/v1/admin/${id}/update`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(id),
  });

  return response.json();
};
