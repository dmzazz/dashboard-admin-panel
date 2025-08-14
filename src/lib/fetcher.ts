import { getAuthToken } from "./auth";

export const fetcher = async (url: string) => {
  // Get token from cookie
  const token = getAuthToken();

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) throw new Error("Fetch error");
  return await response.json();
};
