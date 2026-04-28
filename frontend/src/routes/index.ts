import { createBrowserRouter } from "react-router";
import { adminRoutes } from "./adminRoutes";
import { commonRoutes } from "./commonRoutes";
import { mainRoutes } from "./mainRoutes";
import { accountRoutes } from "./accountRoutes";

export const router = createBrowserRouter([
  mainRoutes,
  commonRoutes,
  adminRoutes,
  accountRoutes,
]);
