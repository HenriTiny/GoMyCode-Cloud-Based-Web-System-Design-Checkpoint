import SidebarItem from "./SidebarItem";
import { useAuth } from "../../context/AuthContext";

import {
  Home,
  Box,
  PlusCircle,
  ClipboardList,
  User,
  LogOut,
} from "lucide-react";

const Sidebar = () => {
  const { user, logout } = useAuth();

  const donorMenu = [
    {
      to: "/donor",
      label: "Dashboard",
      icon: Home,
    },
    {
      to: "/donor/donations",
      label: "My donations",
      icon: Box,
    },
    {
      to: "/donor/new",
      label: "New donation",
      icon: PlusCircle,
    },
    {
      to: "/donor/profile",
      label: "Profile",
      icon: User,
    },
  ];

  const associationMenu = [
    {
      to: "/association",
      label: "Dashboard",
      icon: Home,
    },
    {
      to: "/association/donations",
      label: "Available donations",
      icon: Box,
    },
    {
      to: "/association/reservations",
      label: "My reservations",
      icon: ClipboardList,
    },
    {
      to: "/association/profile",
      label: "Profile",
      icon: User,
    },
  ];

  const menu =
    user?.role === "association"
      ? associationMenu
      : donorMenu;

  return (
    <aside className="w-64 bg-white shadow-md h-[calc(100vh-64px)] p-4 flex flex-col justify-between">

      <div>

        <h2 className="text-lg font-bold mb-6 text-green-600">

          {user?.role === "association"
            ? "Association Panel"
            : "Donor Panel"}

        </h2>

        <div className="space-y-2">

          {menu.map((item) => (

            <SidebarItem
              key={item.to}
              to={item.to}
              label={item.label}
              icon={item.icon}
            />

          ))}

        </div>

      </div>

      <button
        onClick={logout}
        className="flex items-center gap-2 text-red-500 hover:text-red-700 px-4 py-2"
      >
        <LogOut className="w-5 h-5" />
        Logout
      </button>

    </aside>
  );
};

export default Sidebar;