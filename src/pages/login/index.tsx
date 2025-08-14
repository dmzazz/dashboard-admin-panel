import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { loginFormSchema } from "@/lib/form-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type z from "zod";

import { BASE_URL } from "@/config";
import { hashPassword, setAuthToken } from "@/lib/auth";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();

  const form = useForm<z.infer<typeof loginFormSchema>>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (
    values: z.infer<typeof loginFormSchema>,
  ): Promise<any> => {
    try {
      const hashedPassword = hashPassword(values.password);

      const response = await fetch(`${BASE_URL}/api/v1/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: values.email,
          password: hashedPassword,
        }),
      });

      const result = await response.json();

      if (result.err_code) {
        toast.error(result.err_message);
      } else {
        // Set in cookies
        setAuthToken(result.data?.token);

        navigate("/");
      }
    } catch (error: any) {
      toast.error(error);
    }
  };

  return (
    <div className="flex h-screen w-full">
      {/* Left Panel */}
      <div className="bg-primary relative hidden w-[36%] sm:block">
        <img src="/logomark-bei-white 1.png " alt="logomark bei white" />
        <img
          src="/logo-bei-white 1.png"
          alt="logo bei white"
          className="absolute top-[60px] left-[60px]"
        />
      </div>

      {/* Right Panel */}
      <div className="grow">
        <div className="mx-auto mt-20 max-w-md">
          <h1 className="mb-10 text-2xl font-bold">Login Admin</h1>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-bold">Email</FormLabel>
                    <FormControl>
                      <Input placeholder="Masukkan email" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-bold">Password</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder="Masukkan password"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full">
                Masuk
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default Login;
