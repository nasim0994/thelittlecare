import AdminLogin from "@/pages/admin/login/AdminLogin";

export const commonRoutes = {
  path: "/",
  children: [
    {
      path: "/admin/login",
      element: <AdminLogin />,
    },
  ],
};
