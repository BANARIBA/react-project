import { RouterProvider } from "react-router";
import { appRouter } from "./presentation/routes/app.routes";

export const ReactGPT = () => {
  return (
    <>
      <RouterProvider router={appRouter} />
    </>
  );
};
