import { BASE_URL } from "@/config";
import { fetcher } from "@/lib/fetcher";
import useSWR from "swr";

export const useUserDetail = (id: string | null) => {
  const { data, error, isLoading, mutate } = useSWR(
    `${BASE_URL}/api/v1/admin/${id}`,
    fetcher,
  );

  mutate()

  const user = data?.data || [];

  return { user, error, isLoading };
};
