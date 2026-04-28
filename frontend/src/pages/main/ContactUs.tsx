import Spinner from "@/components/shared/Spinner";
import { useGetContactQuery } from "@/redux/features/contact/contactApi";
import { Link } from "react-router-dom";
import React from "react";
import * as FaIcons from "react-icons/fa";
import usePageView from "@/hooks/usePageView";

export default function ContactUs() {
  usePageView("Contact Us");
  window.scrollTo(0, 0);
  const { data, isLoading } = useGetContactQuery({});
  const contact = data?.data;
  const socials = contact?.socials;

  if (isLoading) return <Spinner />;

  return (
    <section className="py-5">
      <div className="container">
        <h2 className="text-4xl font-semibold">{contact?.title}</h2>

        <div className="sm:text-[17px]">
          <div className="mt-2">
            <p className="font-semibold">Location</p>
            <Link
              to={`https://maps.google.com/?q=${encodeURIComponent(
                contact?.address || ""
              )}`}
              target="_blank"
            >
              {contact?.address}
            </Link>
          </div>

          <div className="mt-2">
            <p className="font-semibold">Phone</p>
            <Link to={`tel:${contact?.phone}`}>{contact?.phone}</Link>
          </div>

          <div className="mt-2">
            <p className="font-semibold">Email</p>
            <Link to={`mailto:${contact?.email}`}>{contact?.email}</Link>
          </div>
        </div>

        <div className="mt-4">
          <p className="font-semibold">Follow</p>
          <ul className="mt-2 opacity-85 flex items-center gap-4 text-xl">
            {socials?.map((social: any, i: number) => (
              <Link
                key={i}
                to={social?.url}
                target="_blank"
                className="text-2xl hover:text-primary duration-200 opacity-100"
              >
                {React.createElement(
                  FaIcons[social?.icon as keyof typeof FaIcons] ||
                    FaIcons.FaQuestionCircle
                )}
              </Link>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
