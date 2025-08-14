import type { GENDER } from "@/constant";

export type UpdateUserPayload = {
  first_name?: string;
  last_name?: string;
  email?: string;
  gender?: GENDER;
  date_of_birth?: string; // ISO string
  phone?: string;
  address?: string;
  photo?: File;
};

export type UserType = {
  data: {
    _id: string;
    name: string;
    gender?: GENDER;
    date_of_birth?: string;
    email: string;
    photo?: string;
    phone?: string;
    address?: string;
  };
};
