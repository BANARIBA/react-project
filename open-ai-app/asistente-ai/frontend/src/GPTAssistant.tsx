import { RouterProvider } from "react-router";
import { assistantAppRouter } from "./GPTAssistant.routes";

export const GPTAssistant = () => {
  return (
    <>
      <RouterProvider router={assistantAppRouter} />
    </>
  );
};
