import { NavLink } from "react-router-dom";

const SidebarItem = ({ to, label, icon: Icon }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-2 rounded-lg transition
        ${
          isActive
            ? "bg-green-600 text-white"
            : "text-gray-600 hover:bg-gray-200"
        }`
      }
    >
      {Icon && <Icon className="w-5 h-5" />}
      <span>{label}</span>
    </NavLink>
  );
};

export default SidebarItem;