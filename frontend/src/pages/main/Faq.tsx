import Spinner from "@/components/shared/Spinner";
import usePageView from "@/hooks/usePageView";
import type { IFaq } from "@/interface/faqInterface";
import { useGetAllFAQQuery } from "@/redux/features/faq/faqApi";
import { useState } from "react";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";

export default function Faq() {
  usePageView("FAQ");
  window.scrollTo(0, 0);
  const [toggleFAQ, setToggleFAQ] = useState<null | number>(null);

  const { data, isLoading } = useGetAllFAQQuery({});
  const faqs = data?.data;

  const handelToggleFAQ = (i: number) => {
    if (toggleFAQ === i) {
      return setToggleFAQ(null);
    }
    setToggleFAQ(i);
  };

  if (isLoading) return <Spinner />;

  return (
    <section className="py-5">
      <div className="container">
        <h2 className="text-3xl font-semibold">FREQUENTLY ASKED QUESTIONS</h2>

        <div className="mt-6">
          {faqs?.map((faq: IFaq, i: number) => (
            <div key={i} className="mb-2 border-b">
              <button
                onClick={() => handelToggleFAQ(i)}
                className="flex w-full items-center justify-between rounded bg-base-100 p-4 text-start text-sm font-semibold text-neutral shadow-lg sm:text-base"
              >
                <p>{faq?.question}</p>
                <span>
                  {toggleFAQ === i && "activeFAQ" ? (
                    <IoIosArrowUp />
                  ) : (
                    <IoIosArrowDown />
                  )}
                </span>
              </button>

              {/* Content/Ans */}
              <div
                className={`faq-content bg-base-100 text-justify text-neutral/90 duration-500 ${
                  toggleFAQ === i && "activeFAQ"
                }`}
              >
                <p className="pl-6 pb-5 text-sm sm:text-base">{faq?.ans}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
