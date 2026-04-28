import { BiMap } from "react-icons/bi";
import { TbWorldWww } from "react-icons/tb";
import { HiOutlineDevicePhoneMobile } from "react-icons/hi2";
import { useParams } from "react-router-dom";
import { currencyFormatter } from "@/utils/currencyFormatter";
import numWords from "num-words";
import moment from "moment";
import { useRef } from "react";
import { FaPrint } from "react-icons/fa";
import { useGetExpenseByIdQuery } from "@/redux/features/accounts/expense/expenseApi";
import { useReactToPrint } from "react-to-print";

export default function ViewExpense() {
  const { id } = useParams();
  const contentRef = useRef<HTMLDivElement>(null);
  const reactToPrintFn = useReactToPrint({ contentRef });

  const { data } = useGetExpenseByIdQuery(id);
  const expense = data?.data;

  return (
    <>
      <div className="flex gap-3 justify-end">
        <button
          onClick={reactToPrintFn}
          className="rounded bg-primary px-3.5 py-3 text-base-100"
        >
          <FaPrint />
        </button>
      </div>
      <section ref={contentRef} className="mx-5 my-3 text-black">
        <header className="w-full flex gap-5 items-start">
          <div className="mt-3 w-[57%]">
            <div className="flex justify-between items-center">
              <p className="font-medium">
                Voucher No:{" "}
                {`EM/${moment(expense?.date).format("MMMM-YYYY")}${
                  expense?.invoice
                }`}
              </p>
              <p className="bg-black text-base-100 font-semibold text-xl px-9 py-2 rounded-xl mr-6">
                Voucher
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-4">
              <div className="flex items-center gap-1">
                <p className="font-medium">Name:</p>
                <p className="w-full border border-dashed border-black/80 mt-1"></p>
              </div>
              <div className="flex items-center gap-1">
                <p className="font-medium">Project:</p>
                <p className="w-full border border-dashed border-black/80 mt-1"></p>
              </div>
              <div className="flex items-center gap-1">
                <p className="font-medium">Address:</p>
                <p className="w-full border border-dashed border-black/80 mt-1"></p>
              </div>
            </div>
          </div>
          <div className="w-[35%]">
            <img src="/images/logo.png" alt="logo" className="w-40" />
            <div className="mt-4 grid grid-cols-2 gap-4 text-xs">
              <div className="flex items-center gap-2">
                <p>
                  <HiOutlineDevicePhoneMobile className="text-base" />
                </p>
                <div>
                  <p>+8801711-270465</p>
                  <p>+8801711-270465</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <p>
                  <TbWorldWww className="text-base" />
                </p>
                <p>www.eManagerit.com</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs mt-2">
              <p>
                <BiMap className="text-base" />
              </p>
              <p>
                House:- 06, Road:- 2/B, Block:- J , Baridhara, Gulshan,
                Dhaka-1212, Bangladesh.
              </p>
            </div>

            <div className="mt-2 flex items-center gap-1">
              <p className="font-medium">Date:</p>
              <p className="w-full border-b border-dashed border-black/80 -mt-2 text-[15px] text-neutral/90">
                {moment(expense?.date).format("DD MMM YYYY")}
              </p>
            </div>
          </div>
        </header>

        <div className="mt-4 overflow-hidden">
          <table className="min-w-full table-fixed break-words voucherTable">
            <thead>
              <tr>
                <th className="bg-black text-base-100 w-[5%] text-center">
                  No.
                </th>
                <th className="bg-black text-base-100 w-[55%] text-center">
                  Description
                </th>
                <th className="bg-black text-base-100 w-[20%] text-center"></th>
                <th className="bg-black text-base-100 w-[20%] text-center">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>{expense?.purpose}</td>
                <td></td>
                <td>{currencyFormatter(expense?.amount)}</td>
              </tr>
              <tr>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
              </tr>
              <tr>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
              </tr>
            </tbody>

            <tfoot>
              <tr>
                <th colSpan={3} className="text-end">
                  Total:
                </th>
                <th>{currencyFormatter(expense?.amount)}</th>
              </tr>
              <tr>
                <th colSpan={4}>
                  In Word:{" "}
                  <span className="pl-2">
                    {numWords(expense?.amount)} Taka Onl
                  </span>
                </th>
              </tr>
            </tfoot>
          </table>
        </div>

        <div className="mt-10 flex justify-between items-center">
          <div className="w-36">
            <p className="w-full border border-black"></p>
            <p className="font-medium text-center">Prepared By</p>
          </div>
          <div className="w-36">
            <p className="w-full border border-black"></p>
            <p className="font-medium text-center">Received By</p>
          </div>
          <div className="w-36">
            <p className="w-full  border border-black"></p>
            <p className="font-medium text-center">Approve By</p>
          </div>
        </div>
      </section>
    </>
  );
}
