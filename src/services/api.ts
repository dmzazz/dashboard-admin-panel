import { BASE_URL } from "@/config";
import { getAuthToken } from "@/lib/auth";
import type { UpdateUserPayload } from "@/types";

const token = getAuthToken();

export const updateUser = async (
  payload: UpdateUserPayload,
  id: string,
): Promise<any> => {
  const response = await fetch(`${BASE_URL}/api/v1/admin/${id}/update`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("Failed to update user");
  }

  return response.json();
};

export const deleteUser = async (id: string): Promise<any> => {
  const response = await fetch(`${BASE_URL}/api/v1/admin/${id}/delete`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  return response.json();
};
