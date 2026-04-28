import AccountLayout from "@/layouts/AccountLayout";
import EditProfile from "@/pages/account/EditProfile";
import MyOrders from "@/pages/account/MyOrders";
import MyProfile from "@/pages/account/MyProfile";
import MyReview from "@/pages/account/MyReview";
import MyWishlist from "@/pages/account/MyWishlist";
import Setting from "@/pages/account/Setting";
import AccountProtectedRoute from "@/protectedRoute/AccountProtectedRoute";

export const accountRoutes = {
  path: "/account",
  element: (
    <AccountProtectedRoute>
      <AccountLayout />
    </AccountProtectedRoute>
  ),
  children: [
    {
      path: "orders",
      element: <MyOrders />,
    },
    {
      path: "wishlist",
      element: <MyWishlist />,
    },
    {
      path: "reviews",
      element: <MyReview />,
    },
    {
      path: "profile",
      element: <MyProfile />,
    },
    {
      path: "profile/edit",
      element: <EditProfile />,
    },
    {
      path: "setting",
      element: <Setting />,
    },
  ],
};
