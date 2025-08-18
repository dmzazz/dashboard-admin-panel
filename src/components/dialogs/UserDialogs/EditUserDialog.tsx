import { Button } from "@/components/ui/button";
import {
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useUserDetail } from "@/hooks/useUserDetail";
import type { FC } from "react";

import { UserEditDialogSkeleton } from "@/components/skeleton/UserEditDialogSkeleton";
import { Calendar } from "@/components/ui/calendar";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GENDERS } from "@/constant";
import { updateUserFormSchema } from "@/lib/form-schema";
import { cn, formatBirthDate } from "@/lib/utils";
import { updateUser } from "@/services/api";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarIcon, Eye, EyeOff } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import type z from "zod";

interface EditUserDialogProps {
  id: string;
}

const EditUserDialog: FC<EditUserDialogProps> = ({ id }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { user, error, isLoading } = useUserDetail(id);

  const form = useForm<z.infer<typeof updateUserFormSchema>>({
    resolver: zodResolver(updateUserFormSchema),
    defaultValues: {
      first_name: "",
      last_name: "",
      gender: GENDERS[0],
      date_of_birth: undefined,
      email: "",
      phone: "",
      address: "",
      password: "",
      confirmPassword: "",
      photo: undefined,
    },
  });

  // Mount form data
  useEffect(() => {
    if (user && !isLoading) {
      form.reset({
        first_name: user.first_name || "",
        last_name: user.last_name || "",
        gender: user.gender || "",
        date_of_birth: user.date_of_birth
          ? new Date(user.date_of_birth)
          : undefined,
        email: user.email || "",
        phone: user.phone || "",
        address: user.address || "",
        password: "",
        confirmPassword: "",
        photo: undefined,
      });
    }
  }, [user, isLoading, form]);

  const onSubmit = async (
    values: z.infer<typeof updateUserFormSchema>,
  ): Promise<void> => {
    try {
      const payload: any = {
        first_name: values.first_name,
        last_name: values.last_name,
        gender: values.gender,
        date_of_birth: values.date_of_birth
          ? values.date_of_birth.toISOString()
          : undefined,
        email: values.email,
        phone: values.phone,
        address: values.address,
      };

      if (values.password && values.password.trim() !== "") {
        payload.password = values.password;
      }

      const result = await updateUser(payload, id);

      if (result.err_code) {
        toast.error(result.message);
        console.log(result.message);
      } else {
        toast.success(result.message);
      }
    } catch (error: any) {
      // Error handling is done in the hook
      toast.error(error.message);
    }
  };

  if (error) {
    return (
      <DialogContent className="p-10 sm:max-w-[464px]">
        <DialogHeader className="mb-5">
          <DialogTitle className="text-2xl">Error</DialogTitle>
        </DialogHeader>
        <p className="text-red-500">
          Failed to load user data: {error.message}
        </p>
      </DialogContent>
    );
  }

  // If not user
  if (!user) {
    return (
      <DialogContent className="p-10 sm:max-w-[464px]">
        <DialogHeader className="mb-5">
          <DialogTitle className="text-2xl">User Not Found</DialogTitle>
        </DialogHeader>
        <p>User with ID {id} not found.</p>
      </DialogContent>
    );
  }

  return (
    <DialogContent className="p-10 sm:max-w-[464px]">
      <DialogHeader className="mb-5">
        <DialogTitle className="text-2xl">Edit User</DialogTitle>
      </DialogHeader>

      {isLoading ? (
        <UserEditDialogSkeleton />
      ) : (
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="w-full space-y-8"
          >
            <div className="flex space-x-4">
              <FormField
                control={form.control}
                name="first_name"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel className="font-bold">Nama Depan</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Masukkan nama depan"
                        {...field}
                        className="w-full"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="last_name"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel className="font-bold">Nama Belakang</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Masukkan nama belakang"
                        {...field}
                        className="w-full"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="flex space-x-4">
              <FormField
                control={form.control}
                name="gender"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel className="font-bold">Jenis Kelamin</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl className="w-full">
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih jenis kelamin" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {GENDERS.map((gender) => (
                          <SelectItem key={gender} value={gender}>
                            {gender === "male" ? "male" : "female"}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="date_of_birth"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel className="font-bold">Tanggal Lahir</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "w-full pl-3 text-left font-normal",
                              !field.value && "text-muted-foreground",
                            )}
                          >
                            {field.value ? (
                              formatBirthDate(field.value)
                            ) : (
                              <span>Pilih tanggal</span>
                            )}
                            <CalendarIcon className="text-primary ml-auto h-4 w-4" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) =>
                            date > new Date() || date < new Date("1900-01-01")
                          }
                          captionLayout="dropdown"
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-bold">Email</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Masukkan email"
                      {...field}
                      className="w-full"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-bold">No. Handphone</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Masukkan nomor handphone"
                      {...field}
                      className="w-full"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-bold">Alamat</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Masukkan alamat"
                      {...field}
                      className="w-full"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex space-x-4">
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel className="font-bold">Password</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type={showPassword ? "text" : "password"}
                          placeholder="Masukkan password"
                          {...field}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="text-primary absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-lg"
                        >
                          {showPassword ? <EyeOff /> : <Eye />}
                        </button>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel className="font-bold">
                      Konfirmasi Password
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type={showConfirmPassword ? "text" : "password"}
                          placeholder="Masukkan konfirmasi password"
                          className="pr-10"
                          {...field}
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setShowConfirmPassword(!showConfirmPassword)
                          }
                          className="text-primary absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-lg"
                        >
                          {showConfirmPassword ? <EyeOff /> : <Eye />}
                        </button>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="photo"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-bold">Foto Profil</FormLabel>
                  <FormControl>
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={(e) => field.onChange(e.target.files?.[0])}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" variant="secondary" className="w-full">
              Simpan
            </Button>
          </form>
        </Form>
      )}
    </DialogContent>
  );
};

export default EditUserDialog;
