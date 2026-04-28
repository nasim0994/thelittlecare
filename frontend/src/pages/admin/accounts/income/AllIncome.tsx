import { AiOutlineDelete } from "react-icons/ai";
import { AiOutlineEdit } from "react-icons/ai";
import { Link, useSearchParams } from "react-router-dom";
import { type TResponse } from "@/interface/globalInterface";
import toast from "react-hot-toast";
import { currencyFormatter } from "@/utils/currencyFormatter";
import moment from "moment";
import PaginationWrap from "@/components/PaginationWrap/PaginationWrap";
import { useEffect, useRef, useState } from "react";
import { formatToLocalISOString } from "@/utils/formatToLocalISOString";
import { FaSort } from "react-icons/fa";
import { customStaticRanges, maximumRange } from "@/utils/customStaticRanges";
import { BsCalendarDate } from "react-icons/bs";
import { DateRangePicker } from "react-date-range";
import {
  useDeleteIncomeMutation,
  useGetAllIncomeQuery,
} from "@/redux/features/accounts/incomeApi";
import type { IIncome } from "@/interface/accounts/incomeinterface";

export default function AllIncome() {
  const searchParams = new URLSearchParams(location.search);
  const urlPage = searchParams.get("page") || 1;
  const urlLimit = searchParams.get("limit") || "50";
  const urlStartDate = searchParams.get("startDate");
  const urlEndDate = searchParams.get("endDate");
  const [, setSearchParams] = useSearchParams();
  const ref = useRef<HTMLDivElement>(null);
  const [limit, setLimit] = useState<undefined | string>(urlLimit);
  const [currentPage, setCurrentPage] = useState(1);
  const [dateSort, setDateSort] = useState("-date");
  const [openDate, setOpenDate] = useState(false);
  const [state, setState] = useState([
    {
      startDate: urlStartDate
        ? new Date(urlStartDate)
        : maximumRange.range().startDate,
      endDate: urlEndDate ? new Date(urlEndDate) : maximumRange.range().endDate,
      key: "selection",
    },
  ]);
  const startDate = state[0].startDate
    ? formatToLocalISOString(state[0].startDate)
    : "";
  const endDate = state[0].endDate
    ? formatToLocalISOString(state[0].endDate)
    : "";

  useEffect(() => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev.toString());
      params.set("page", String(urlPage));
      params.set("limit", String(urlLimit));
      params.set("startDate", startDate);
      params.set("endDate", endDate);
      return params;
    });
  }, [urlPage, urlLimit, setSearchParams, startDate, endDate]);

  useEffect(() => {
    setCurrentPage(Number(urlPage));
    setLimit(urlLimit);
  }, [urlLimit, urlPage]);

  const handleClickOutside = (e: MouseEvent) => {
    if (ref.current && !ref.current.contains(e.target as Node)) {
      setOpenDate(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const formatDateLabel = () => {
    const { startDate, endDate } = state[0];
    const matched = customStaticRanges.find(
      (sr) =>
        typeof sr.isSelected === "function" &&
        sr.isSelected({ startDate, endDate })
    );
    const formattedStart = moment(startDate).format("MMM DD, YYYY");
    const formattedEnd = moment(endDate).format("MMM DD, YYYY");
    if (matched) {
      if (formattedStart === formattedEnd) {
        return `${matched.label}: ${formattedStart}`;
      }
      return `${matched.label}: ${formattedStart} - ${formattedEnd}`;
    }
    return `${formattedStart} - ${formattedEnd}`;
  };

  const { data } = useGetAllIncomeQuery({
    limit,
    page: currentPage,
    sort: `${dateSort}`,
    startDate,
    endDate,
  });
  const incomes = data?.data || [];

  const [deleteIncome] = useDeleteIncomeMutation();
  const handleDelete = async (id: string) => {
    const isConfirm = window.confirm(
      "Are you sure you want to delete this Income ?"
    );
    if (isConfirm) {
      const res = (await deleteIncome(id)) as TResponse;
      if (res?.data?.success) {
        toast.success(res?.data?.message || "Income deleted successfully!");
      } else {
        toast.error(res?.error?.data?.message || "Failed to delete Income!");
        console.log(res);
      }
    }
  };

  return (
    <section>
      <div className="bg-base-100 p-2 border border-border rounded shadow flex justify-between items-center">
        <h2 className="font-medium text-neutral">All Income</h2>
        <div>
          <Link
            to="/admin/accounts/income/add"
            state={{ page: currentPage, limit }}
            className="primary_btn"
          >
            Add Income
          </Link>
        </div>
      </div>
      <div className="mt-1 p-2 bg-base-100 border border-border rounded-lg shadow text-neutral">
        <div className="flex flex-wrap items-center gap-2 text-sm text-neutral">
          <div ref={ref}>
            <button
              onClick={() => setOpenDate(!openDate)}
              className="border rounded cursor-pointer dateFilterBtn w-full py-1.5 px-2 text-sm hover:bg-gray-100 duration-200 flex items-center gap-2"
            >
              <BsCalendarDate className="-mt-px text-[15px]" />{" "}
              {formatDateLabel()}
            </button>
            {openDate && (
              <div className="absolute z-50">
                <DateRangePicker
                  onChange={(item) => {
                    const { startDate, endDate } = item.selection;
                    setState([
                      {
                        startDate: startDate ?? new Date(),
                        endDate: endDate ?? new Date(),
                        key: "selection",
                      },
                    ]);
                    setOpenDate(false);
                    setCurrentPage(1);
                  }}
                  moveRangeOnFirstSelection={false}
                  months={2}
                  ranges={state}
                  staticRanges={customStaticRanges as any[]}
                  direction={
                    window.innerWidth < 640 ? "vertical" : "horizontal"
                  }
                />
              </div>
            )}
          </div>
        </div>

        <div className="mt-1 relative overflow-x-auto border rounded-lg text-neutral">
          <table>
            <thead>
              <tr>
                <th>SL</th>
                <th>
                  <div className="flex justify-between items-center gap-2">
                    <p>Date</p>
                    <button
                      className="opacity-50 hover:opacity-100 duration-200"
                      onClick={() =>
                        setDateSort((prev) => {
                          if (prev === "-date") return "date";
                          if (prev === "date") return "-date";
                          return "-date";
                        })
                      }
                    >
                      <FaSort />
                    </button>
                  </div>
                </th>
                <th>Invest By</th>
                <th>Amount</th>
                <th>Payment</th>
                <th className="w-[25%]">Note</th>
                <th>Added</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {incomes?.map((income: IIncome, i: number) => (
                <tr key={income?._id}>
                  <td>{i + 1}</td>
                  <td>{moment(income?.date).format("DD MMM YYYY")}</td>
                  <td>{income?.source}</td>
                  <td>{currencyFormatter(income?.amount)}</td>
                  <td>{income?.paymentMethod?.name}</td>
                  <td>{income?.note}</td>
                  <td>{income?.addedBy?.name}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/admin/accounts/income/edit/${income?._id}`}
                        state={{ page: currentPage, limit, startDate, endDate }}
                      >
                        <AiOutlineEdit />
                      </Link>
                      <button onClick={() => handleDelete(income?._id)}>
                        <AiOutlineDelete />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <PaginationWrap
        limit={limit}
        setLimit={setLimit}
        meta={data?.meta}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </section>
  );
}
