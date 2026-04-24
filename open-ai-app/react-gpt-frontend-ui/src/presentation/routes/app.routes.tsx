import { createBrowserRouter, Navigate } from "react-router";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { menuRoutes } from "../../consts";
import type { MenuItemRoutes } from "../../interfaces";

export const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <DashboardLayout />,
    children: [
      ...menuRoutes.map((route: MenuItemRoutes) => ({
        path: route.to,
        element: route.component,
      })),
      {
        path: '',
        element: <Navigate to={menuRoutes[0].to} />
      }
    ],
  },
]);
