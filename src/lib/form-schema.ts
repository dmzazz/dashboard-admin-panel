import { ACCEPTED_FORMATS, GENDERS, MAX_SIZE } from "@/constant";
import { z } from "zod";

export const registerFormSchema = z
  .object({
    first_name: z
      .string()
      .min(2, "Nama depan minimal 2 karakter")
      .max(50, "Nama depan maksimal 50 karakter")
      .regex(/^[a-zA-Z\s]+$/, "Nama depan hanya boleh berisi huruf"),
    last_name: z
      .string()
      .min(2, "Nama belakang minimal 2 karakter")
      .max(50, "Nama belakang maksimal 50 karakter")
      .regex(/^[a-zA-Z\s]+$/, "Nama belakang hanya boleh berisi huruf"),
    gender: z.enum(GENDERS),
    date_of_birth: z.date({ error: "Tanggal wajib di isi" }).refine((date) => {
      const today = new Date();
      const age = today.getFullYear() - date.getFullYear();
      return age >= 8;
    }, "Usia harus lebih dari 8 tahun"),
    email: z
      .string()
      .email("Format email tidak valid")
      .max(20, "Email maksimal 20 karakter")
      .toLowerCase(),
    phone: z
      .string()
      .regex(
        /^(\+62|62|0)[0-9]{9,13}$/,
        "Format nomor telepon tidak valid (contoh: 081234567890 atau +6281234567890)",
      ),
    address: z
      .string()
      .min(5, "Alamat minimal 5 karakter")
      .max(100, "Alamat maksimal 100 karakter"),
    photo: z
      .instanceof(File, { message: "Wajib upload image" })
      .refine((file) => file.size <= MAX_SIZE, {
        message: "Ukuran file maksimal 5MB",
      })
      .refine((file) => ACCEPTED_FORMATS.includes(file.type), {
        message: "Format file harus JPG/JPEG",
      }),

    password: z
      .string()
      .min(8, "Password minimal 8 karakter")
      .max(100, "Password maksimal 100 karakter")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        "Password harus mengandung minimal 1 huruf besar, dan 1 angka",
      ),
    confirmPassword: z
      .string()
      .min(8, "Konfirmasi password minimal 8 karakter")
      .max(100, "Konfirmasi password maksimal 100 karakter"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Password dan konfirmasi password tidak sama",
    path: ["confirmPassword"],
  });

export const loginFormSchema = z.object({
  email: z
    .string()
    .email("Format email tidak valid")
    .max(100, "Email maksimal 100 karakter")
    .toLowerCase(),

  password: z
    .string()
    .min(1, "Password wajib diisi")
    .max(100, "Password maksimal 100 karakter"),
});

export const updateUserFormSchema = z
  .object({
    first_name: z
      .string()
      .min(2, "Nama depan minimal 2 karakter")
      .max(50, "Nama depan maksimal 50 karakter")
      .regex(/^[a-zA-Z\s]+$/, "Nama depan hanya boleh berisi huruf")
      .optional(),
    last_name: z
      .string()
      .min(2, "Nama belakang minimal 2 karakter")
      .max(50, "Nama belakang maksimal 50 karakter")
      .regex(/^[a-zA-Z\s]+$/, "Nama belakang hanya boleh berisi huruf")
      .optional(),
    gender: z.enum(GENDERS).optional(),
    date_of_birth: z
      .date({ error: "Tanggal wajib di isi" })
      .refine((date) => {
        const today = new Date();
        const age = today.getFullYear() - date.getFullYear();
        return age >= 8;
      }, "Usia harus lebih dari 8 tahun")
      .optional(),
    email: z
      .string()
      .email("Format email tidak valid")
      .max(100, "Email maksimal 100 karakter")
      .toLowerCase()
      .optional(),
    phone: z
      .string()
      .regex(/^(\+62|62|0)[0-9]{9,13}$/, "Format nomor telepon tidak valid")
      .optional(),
    address: z
      .string()
      .min(2, "Alamat minimal 2 karakter")
      .max(200, "Alamat maksimal 200 karakter")
      .optional(),
    photo: z
      .instanceof(File, { message: "Wajib upload image" })
      .refine((file) => file.size <= MAX_SIZE, {
        message: "Ukuran file maksimal 5MB",
      })
      .refine((file) => ACCEPTED_FORMATS.includes(file.type), {
        message: "Format file harus JPG/JPEG",
      })
      .optional(),
    password: z
      .string()
      .min(8, "Password minimal 8 karakter")
      .max(100, "Password maksimal 100 karakter")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        "Password harus mengandung minimal  1 huruf besar, dan 1 angka",
      )
      .optional()
      .or(z.literal("")),
    confirmPassword: z
      .string()
      .min(8, "Konfirmasi password minimal 8 karakter")
      .max(100, "Konfirmasi password maksimal 100 karakter")
      .optional()
      .or(z.literal("")),
  })
  .refine(
    (data) => {
      // Only validate password match if both are provided
      if (data.password || data.confirmPassword) {
        return data.password === data.confirmPassword;
      }
      return true;
    },
    {
      message: "Password dan konfirmasi password tidak sama",
      path: ["confirmPassword"],
    },
  );

export type RegisterFormData = z.infer<typeof registerFormSchema>;
export type LoginFormData = z.infer<typeof loginFormSchema>;
export type UpdateUserFormData = z.infer<typeof updateUserFormSchema>;
