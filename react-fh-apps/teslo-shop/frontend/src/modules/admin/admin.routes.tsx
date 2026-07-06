import { AdminProductsPage } from "./pages/AdminProductsPage";
import { lazy } from "react";
import { DashboardPage } from "./pages/DashboardPage";

const AdminLayout = lazy(() => import("./layouts/AdminLayout"));

export function AdminRoutes() {
  return {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: "products",
        element: <AdminProductsPage />,
      },
    ],
  };
}
