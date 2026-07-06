import { RouterProvider } from "react-router";
import { TesloShopAppRoutes } from "./TesloShopApp.routes";

export const TesloShopApp = () => {
  return (
    <RouterProvider router={TesloShopAppRoutes} />
  );
};
