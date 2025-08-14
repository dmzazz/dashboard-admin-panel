import { getAuthToken } from "@/lib/auth";
import { Navigate, Outlet } from "react-router";

export const ProtectedRoute = () => {
  // Get the authentication token from cookies
  const isAuthenticated = getAuthToken();

  // If the token is not present, redirect to the login page
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export const GuestRoute = () => {
  // Get the authentication token from cookies
  const isAuthenticated = getAuthToken();

  // If the token is present, redirect to the dashboard
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};
