import { createBrowserRouter, Navigate } from "react-router";
import { AdminRoutes } from "./admin/admin.routes";
import { AuthRoutes } from "./auth/auth.routes";
import { ShopRoutes } from "./shop/shop.routes";

export const TesloShopAppRoutes = createBrowserRouter([
  ShopRoutes(),
  AuthRoutes(),
  AdminRoutes(),
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);
