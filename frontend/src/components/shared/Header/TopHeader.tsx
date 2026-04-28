import { RiSendPlaneFill } from "react-icons/ri";
import { Link } from "react-router-dom";
import Marquee from "react-fast-marquee";
import { useGetAllHeadlineQuery } from "@/redux/features/headline/headlineApi";
import type { IHeadline } from "@/interface/headlineInterface";
import React from "react";
import * as FaIcons from "react-icons/fa";
import { useGetContactQuery } from "@/redux/features/contact/contactApi";

export default function TopHeader() {
  const { data } = useGetAllHeadlineQuery({});
  const headlines = data?.data || [];

  const { data: contactData } = useGetContactQuery({});
  const socials = contactData?.data?.socials;

  return (
    <section className="bg-primary text-primary-foreground py-2">
      <div className="container">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="sm:col-span-2">
            {headlines?.length > 0 && (
              <Marquee>
                <div className="flex items-center gap-6  text-[13px] font-medium uppercase text-base-100">
                  {headlines?.map((headline: IHeadline) => (
                    <p key={headline?._id}>{headline?.title} |</p>
                  ))}
                </div>
              </Marquee>
            )}
          </div>

          <div className="hidden sm:flex items-center justify-end gap-4">
            <Link to="/track-order" className="flex items-center gap-2 text-sm">
              <RiSendPlaneFill /> Track Order
            </Link>

            <ul className="opacity-85 flex items-center gap-3 text-xl">
              {socials?.map((social: any, i: number) => (
                <Link
                  key={i}
                  to={social?.url}
                  target="_blank"
                  className="text-base"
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
      </div>
    </section>
  );
}
