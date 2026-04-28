import PaginationWrap from "@/components/PaginationWrap/PaginationWrap";
import DateRangeFilter from "@/components/shared/DateRangeFilter/DateRangeFilter";
import { Input } from "@/components/ui/input";
import { useGetPurchaseReportQuery } from "@/redux/features/report/reportApi";
import { currencyFormatter } from "@/utils/currencyFormatter";
import { maximumRange } from "@/utils/customStaticRanges";
import { formatToLocalISOString } from "@/utils/formatToLocalISOString";
import { useState } from "react";

interface IPurchaseReport {
  _id: string;
  product: {
    _id: string;
    title: string;
    thumbnail: string;
  };
  totalPurchase: number;
  totalPurchaseAmount: number;
}

export default function PurchaseReport() {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [limit, setLimit] = useState<undefined | number | string>(20);
  const [search, setSearch] = useState<string>("");
  const [state, setState] = useState([
    {
      startDate: maximumRange.range().startDate,
      endDate: maximumRange.range().endDate,
      key: "selection",
    },
  ]);
  const startDate = state[0].startDate
    ? formatToLocalISOString(state[0].startDate)
    : "";
  const endDate = state[0].endDate
    ? formatToLocalISOString(state[0].endDate)
    : "";

  const { data } = useGetPurchaseReportQuery({
    limit,
    page: currentPage,
    search,
    startDate,
    endDate,
  });
  const purchases = data?.data || [];

  return (
    <section>
      <div className="bg-base-100 p-2 border border-border rounded shadow flex justify-between items-center">
        <h2 className="font-medium text-neutral">Purchase Report</h2>
      </div>

      <div className="mt-1 p-2 bg-base-100 border border-border rounded-lg shadow text-neutral">
        <div className="flex flex-wrap items-center gap-2 text-sm text-neutral">
          <div>
            <Input
              placeholder="search product..."
              className="w-60"
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              value={search}
            />
          </div>
          <DateRangeFilter state={state} setState={setState} />
        </div>

        <div className="mt-1 relative overflow-x-auto border rounded-[6px]">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th>Product</th>
                <th>Total Purchase</th>
                <th>Total Amount</th>
              </tr>
            </thead>
            <tbody>
              {purchases?.map((report: IPurchaseReport) => (
                <>
                  <tr key={report?._id} className="border-b">
                    <td>
                      <div className="flex items-center gap-2">
                        <img
                          src={`${import.meta.env.VITE_BACKEND_URL}/${
                            report?.product?.thumbnail
                          }`}
                          alt={report?.product?.title}
                          className="h-9 w-9 rounded-lg"
                          loading="lazy"
                        />
                        {report?.product?.title?.length > 80
                          ? report?.product?.title.slice(0, 80) + "..."
                          : report?.product?.title}
                      </div>
                    </td>
                    <td>{report?.totalPurchase}</td>
                    <td>{currencyFormatter(report?.totalPurchaseAmount)}</td>
                  </tr>
                </>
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
