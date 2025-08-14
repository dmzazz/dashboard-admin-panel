import { Outlet } from "react-router";
import Sidebar from "../Sidebar";

export const MainLayouts = () => {
  return (
    <div className="flex h-full min-h-screen w-full">
      <Sidebar />

      <div className="grow bg-[#F1F3FC] px-5 py-5">
        <Outlet />
      </div>
    </div>
  );
};
