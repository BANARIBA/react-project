import type { JSX } from "react";

export interface MenuItemRoutes {
  to: string;
  icon: string;
  title: string;
  description: string;
  component: JSX.Element;
}