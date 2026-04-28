import MainLayout from "@/layouts/MainLayout";
import Load from "@/utils/loadComponent";
import { lazy } from "react";

// Lazy Imports
const AboutUs = lazy(() => import("@/pages/main/AboutUs"));
const BlogDetails = lazy(() => import("@/pages/main/BlogDetails"));
const Blogs = lazy(() => import("@/pages/main/Blogs"));
const CartPage = lazy(() => import("@/pages/main/CartPage"));
const Checkout = lazy(() => import("@/pages/main/Checkout"));
const ContactUs = lazy(() => import("@/pages/main/ContactUs"));
const CustomPage = lazy(() => import("@/pages/main/CustomPage"));
const Faq = lazy(() => import("@/pages/main/Faq"));
const Home = lazy(() => import("@/pages/main/Home"));
const Login = lazy(() => import("@/pages/main/Login"));
const NotFound = lazy(() => import("@/pages/main/NotFound"));
const OrderSuccess = lazy(() => import("@/pages/main/OrderSuccess"));
const ProductDetails = lazy(() => import("@/pages/main/ProductDetails"));
const Register = lazy(() => import("@/pages/main/Register"));
const Shop = lazy(() => import("@/pages/main/Shop"));
const TrackOrder = lazy(() => import("@/pages/main/TrackOrder"));
const WishlistPage = lazy(() => import("@/pages/main/WishlistPage"));

export const mainRoutes = {
  path: "/",
  element: <MainLayout />,
  children: [
    {
      path: "/",
      element: Load(<Home />),
    },
    {
      path: "/products",
      element: Load(<Shop />),
    },
    {
      path: "/product/:slug",
      element: Load(<ProductDetails />),
    },
    {
      path: "/cart",
      element: Load(<CartPage />),
    },
    {
      path: "/checkout",
      element: Load(<Checkout />),
    },
    {
      path: "/wishlist",
      element: Load(<WishlistPage />),
    },
    {
      path: "/about-us",
      element: Load(<AboutUs />),
    },
    {
      path: "/contact-us",
      element: Load(<ContactUs />),
    },
    {
      path: "/faq",
      element: Load(<Faq />),
    },
    {
      path: "/order/success/:id",
      element: Load(<OrderSuccess />),
    },
    {
      path: "/login",
      element: Load(<Login />),
    },
    {
      path: "/register",
      element: Load(<Register />),
    },
    {
      path: "/track-order",
      element: Load(<TrackOrder />),
    },
    {
      path: "/:slug",
      element: Load(<CustomPage />),
    },
    {
      path: "/blogs",
      element: Load(<Blogs />),
    },
    {
      path: "/blog/:slug",
      element: Load(<BlogDetails />),
    },
    {
      path: "*",
      element: Load(<NotFound />),
    },
  ],
};
