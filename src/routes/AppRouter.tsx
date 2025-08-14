import { Route, Routes } from "react-router";

import { MainLayouts } from "@/components/layouts/MainLayouts";
import NotFound from "@/pages/Not-found";
import MenuTwo from "@/pages/dashboard/menu-2";
import MenuThree from "@/pages/dashboard/menu-3";
import MenuFour from "@/pages/dashboard/menu-4";
import MenuFive from "@/pages/dashboard/menu-5";
import User from "@/pages/dashboard/user";
import Login from "@/pages/login";
import Register from "@/pages/register/Register";
import { GuestRoute, ProtectedRoute } from "./PrivateRouter";

export const AppRouter = () => {
  return (
    <Routes>
      {/* Guest routes */}
      <Route element={<GuestRoute />}>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Route>

      {/* Private routes */}
      <Route element={<ProtectedRoute />}>
        {/* Layouts with sidebar */}
        <Route element={<MainLayouts />}>
          <Route path="/" element={<User />} />
          <Route path="/menu-2" element={<MenuTwo />} />
          <Route path="/menu-3" element={<MenuThree />} />
          <Route path="/menu-4" element={<MenuFour />} />
          <Route path="/menu-5" element={<MenuFive />} />
        </Route>

        {/* 404 fallback */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};
