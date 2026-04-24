import { NavLink } from "react-router";
import type { MenuItemRoutes } from "../../interfaces";

type SidebarMenuItemProps = {
  route: MenuItemRoutes;
};

export const SidebarMenuItem = ({ route }: SidebarMenuItemProps) => {
  return (
    <NavLink
      key={route.to}
      to={route.to}
      className={({ isActive }) =>
        isActive
          ? "flex justify-center items-center bg-gray-800 rounded-md p-2 transition-colors"
          : "flex justify-center items-center hover:bg-gray-800 rounded-md p-2 transition-colors"
      }
    >
      <i className={`${route.icon} text-2xl mr-4 text-indigo-400`}></i>
      <div className="flex flex-col grow">
        <span className="text-white text-lg font-semibold">{route.title}</span>
        <span className="text-gray-400 text-sm">{route.description}</span>
      </div>
    </NavLink>
  );
};
