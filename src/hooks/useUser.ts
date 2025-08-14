import { fetcher } from "@/lib/fetcher";
import { useState } from "react";
import { useSearchParams } from "react-router";
import useSWR from "swr";

// Base URL for the API
const base_url = import.meta.env.VITE_API_URL;

export const useUser = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [openView, setOpenView] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);

  // Get pagination values from URL
  const offset = parseInt(searchParams.get("offset") || "0");
  const limit = parseInt(searchParams.get("limit") || "5");

  // Fetch users using SWR with pagination
  const { data, error, isLoading, mutate } = useSWR(
    `${base_url}/api/v1/admin?offset=${offset}&limit=${limit}`,
    fetcher,
  );

  mutate();

  // Extract users and total from the fetched data
  const users = data?.data || [];

  // Handle opening the view dialog
  const handleOpenView = (isOpen: boolean, userId: string) => {
    setOpenView(isOpen);
    setSelectedUserId(isOpen ? userId : null);
  };

  // Handle opening the edit dialog
  const handleOpenEdit = (isOpen: boolean, userId?: string) => {
    setOpenEdit(isOpen);
    if (isOpen && userId) setSelectedUserId(userId);
  };

  // Handle previous pagination
  const handlePreviousPagination = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (offset > 0) {
      setSearchParams({
        offset: Math.max(0, offset - limit).toString(),
        limit: limit.toString(),
      });
    }
  };

  // Handle next pagination
  const handleNextPagination = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (users.length === limit) {
      setSearchParams({
        offset: (offset + limit).toString(),
        limit: limit.toString(),
      });
    }
  };

  const currentPage = Math.floor(offset / limit) + 1 || 0;

  return {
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
  };
};
