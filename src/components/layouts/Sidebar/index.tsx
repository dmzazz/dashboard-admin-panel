import { Menu } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router";

interface NavItem {
  name: string;
  path: string;
  icon: string;
}

// Define the navigation items
const navItems: NavItem[] = [
  { name: "User Aktif", path: "/", icon: "/nav-item.png" },
  { name: "Menu 2", path: "/menu-2", icon: "/nav-item.png" },
  { name: "Menu 3", path: "/menu-3", icon: "/nav-item.png" },
  { name: "Menu 4", path: "/menu-4", icon: "/nav-item.png" },
  { name: "Menu 5", path: "/menu-5", icon: "/nav-item.png" },
];

const Sidebar = () => {
  const [open, setOpen] = useState(true);

  const handleClickToggle = () => {
    setOpen(!open);
  };

  // Get the current location to determine active nav item
  const location = useLocation();

  return (
    <nav
      className={`${open ? "w-[260px]" : "w-[80px]"} h-screen transition-all duration-300`}
    >
      {/* Title */}
      <div className="mt-5 flex h-[70px] w-full items-center justify-between px-6">
        {open && <img src="/logo-bei 1.png" alt="Logo bei 1" className="h-8" />}

        <Menu className="cursor-pointer" onClick={handleClickToggle} />
      </div>

      {/* Nav */}
      <div>
        <ul>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li
                key={item.path}
                className={`hover:bg-primary/50 px-6 py-3 transition-colors hover:text-white cursor-pointer ${
                  isActive ? "bg-primary text-white" : ""
                }`}
              >
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 ${
                    isActive ? "font-semibold" : ""
                  }`}
                >
                  <img src={item.icon} alt={item.name} />
                  {open && <span>{item.name}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
};

export default Sidebar;
