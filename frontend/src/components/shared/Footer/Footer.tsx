import { useGetContactQuery } from "@/redux/features/contact/contactApi";
import { useGetLogosQuery } from "@/redux/features/logo/logoApi";
import { Link } from "react-router-dom";
import React from "react";
import * as FaIcons from "react-icons/fa";
// import { useGetAllCategoryQuery } from "@/redux/features/category/categoryApi";
// import type { ICategory } from "@/interface/categoryInterface";
import { useGetAllPagesQuery } from "@/redux/features/pages/pagesApi";
import type { IPages } from "@/interface/pageInterface";
import SocialFixedBtn from "../SocialFixedBtn";

export default function Footer() {
  const { data } = useGetLogosQuery({});
  const logo = data?.data;

  const { data: contactData } = useGetContactQuery({});
  const contact = contactData?.data;
  const socials = contact?.socials;

  // const { data: category } = useGetAllCategoryQuery({ limit: 8 });
  // const categories = category?.data || [];

  const { data: customPage } = useGetAllPagesQuery({});
  const pages = customPage?.data;

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary pt-10 pb-5 text-primary-foreground">
      <div className="container">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-20">
          <div className="lg:col-span-2">
            <Link to="/">
              <img
                src={import.meta.env.VITE_BACKEND_URL + logo?.logoLight}
                alt="Logo"
                className="w-36 sm:w-44"
              />
            </Link>
            <p className="mt-2 text-[15px] opacity-90 font-light">
              {contact?.bio}
            </p>
            <ul className="opacity-85 mt-4 flex items-center gap-3 text-xl">
              {socials?.map((social: any, i: number) => (
                <Link
                  key={i}
                  to={social?.url}
                  target="_blank"
                  className="text-2xl"
                >
                  {React.createElement(
                    FaIcons[social?.icon as keyof typeof FaIcons] ||
                    FaIcons.FaQuestionCircle
                  )}
                </Link>
              ))}
            </ul>
          </div>

          {/* <div>
            <h4 className="font-medium text-xl">Categories</h4>
            <ul className="mt-4 flex flex-col gap-2 text-gray-300">
              {categories?.map((category: ICategory) => (
                <li key={category?._id}>
                  <Link
                    to={`/products?category=${category?.slug}`}
                    className="hover:text-gray-100 duration-200"
                  >
                    {category?.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div> */}

          <div>
            <h4 className="font-medium text-xl">Information</h4>
            <ul className="mt-4 flex flex-col gap-2 text-gray-300">
              <li>
                <Link
                  to="/about-us"
                  className="hover:text-gray-100 duration-200"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact-us"
                  className="hover:text-gray-100 duration-200"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-gray-100 duration-200">
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="hover:text-gray-100 duration-200"
                >
                  Shop
                </Link>
              </li>
              {pages?.map((page: IPages) => (
                <li key={page?._id}>
                  <Link
                    to={`${page?.slug}`}
                    className="hover:text-gray-100 duration-200"
                  >
                    {page?.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/blogs" className="hover:text-gray-100 duration-200">
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  to="/track-order"
                  className="hover:text-gray-100 duration-200"
                >
                  Track Order
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-xl">Contact Information</h4>
            <ul className="mt-4 flex flex-col gap-2 text-gray-300">
              <li>
                <h4 className="font-medium">Phone:</h4>
                <Link
                  to={`tel:${contact?.phone}`}
                  className="hover:text-gray-100 duration-200"
                >
                  {contact?.phone}
                </Link>
              </li>
              <li>
                <h4 className="font-medium">Email:</h4>
                <Link
                  to={`mailto:${contact?.email}`}
                  className="hover:text-gray-100 duration-200"
                >
                  {contact?.email}
                </Link>
              </li>
              <li>
                <h4 className="font-medium">Address:</h4>
                <Link
                  to={`https://maps.google.com/?q=${encodeURIComponent(
                    contact?.address || ""
                  )}`}
                  target="_blank"
                  className="hover:text-gray-100 duration-200"
                >
                  {contact?.address}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t pt-5 text-center text-[15px] text-gray-300">
          Copyright © {currentYear} . All rights reserved.{" "}
          <span className="hidden">
            Developed by{" "}
            <Link
              to="https://codertech.pro"
              target="_blank"
              className="text-base text-base-100 hover:underline"
            >
              CoderTech
            </Link>
          </span>
        </div>
      </div>

      <SocialFixedBtn socials={socials} />
    </footer>
  );
}
