import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Utility functions for formatting dates in components dashboard
export const formatUserDate = (dateString: Date | undefined) => {
  if (!dateString) return "Invalid Date";

  return new Date(dateString).toLocaleDateString("en-GB", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
  });
};

// Utility function for formatting birth dates
export const formatBirthDate = (dateString: Date | undefined) => {
  if (!dateString) return "Invalid Date";

  return new Date(dateString).toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};
