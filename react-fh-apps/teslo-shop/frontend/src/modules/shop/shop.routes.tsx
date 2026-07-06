import { lazy } from "react";
import { GenderPage } from "./pages/GenderPage";
import { HomePage } from "./pages/HomePage";
import { ProductPage } from "./pages/ProductPage";

const ShopLayout = lazy(() => import("./layouts/ShopLayout"));

export function ShopRoutes() {
  return {
    path: "/",
    element: <ShopLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "product/:idSlug",
        element: <ProductPage />,
      },
      {
        path: "gender/:gender",
        element: <GenderPage />,
      },
    ],
  };
}
