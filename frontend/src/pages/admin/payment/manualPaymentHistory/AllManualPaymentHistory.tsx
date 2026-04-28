import { AiOutlineDelete } from "react-icons/ai";
import {
  useDeleteManualPaymentHistoryMutation,
  useGetAllManualPaymentHistoryQuery,
} from "@/redux/features/manualPaymentHistory/manualPaymentHistoryApi";
import type { IManualPaymentHistory } from "@/interface/manualPaymentHistoryInterface";
import moment from "moment";
import { currencyFormatter } from "@/utils/currencyFormatter";
import type { TResponse } from "@/interface/globalInterface";
import toast from "react-hot-toast";
import ManualPaymentStatus from "@/components/modules/admin/manualPaymentHistory/ManualPaymentStatus";
import { useState } from "react";
import { maximumRange } from "@/utils/customStaticRanges";
import { formatToLocalISOString } from "@/utils/formatToLocalISOString";
import ManualPaymentFilter from "@/components/modules/admin/manualPaymentHistory/ManualPaymentFilter";
import PaginationWrap from "@/components/PaginationWrap/PaginationWrap";

export default function AllManualPaymentHistory() {
  const [limit, setLimit] = useState<undefined | string>("20");
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string | undefined>("");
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

  const { data } = useGetAllManualPaymentHistoryQuery({
    startDate,
    endDate,
    limit,
    page: currentPage,
    search,
    status: selectedStatus === "all" ? undefined : selectedStatus,
  });
  const histories = data?.data || [];

  const [deleteManualPaymentHistory] = useDeleteManualPaymentHistoryMutation();
  const handleDelete = async (id: string) => {
    const isConfirm = window.confirm(
      "Are you sure you want to delete this Manual Payment History?"
    );
    if (isConfirm) {
      const res = (await deleteManualPaymentHistory(id)) as TResponse;
      if (res?.data?.success) {
        toast.success(
          res?.data?.message || "Manual Payment History deleted successfully!"
        );
      } else {
        toast.error(
          Array.isArray(res?.error?.data?.error) &&
            res?.error?.data?.error.length > 0
            ? `${res?.error?.data?.error[0]?.path || ""} ${
                res?.error?.data?.error[0]?.message || ""
              }`.trim()
            : res?.error?.data?.message || "Something went wrong!"
        );
        console.log(res);
      }
    }
  };

  return (
    <section>
      <div className="bg-base-100 p-2 border border-border rounded shadow flex justify-between items-center">
        <h2 className="font-medium text-neutral">All Manual Payment History</h2>
      </div>

      <div className="mt-1 p-2 bg-base-100 border border-border rounded-lg shadow text-neutral">
        <ManualPaymentFilter
          search={search}
          setSearch={setSearch}
          selectedStatus={selectedStatus}
          setSelectedStatus={setSelectedStatus}
          state={state}
          setState={setState}
        />

        <div className="mt-2 relative overflow-x-auto border rounded-lg">
          <table>
            <thead>
              <tr>
                <th>SL</th>
                <th>Date</th>
                <th>Order</th>
                <th>Account Number</th>
                <th>Transaction ID</th>
                <th>Payment Method</th>
                <th>Order Amount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {histories?.map((history: IManualPaymentHistory, i: number) => (
                <tr key={history?._id}>
                  <td>{i + 1}</td>
                  <td>{moment(history?.date).format("DD MMM YYYY")}</td>
                  <td>INV-{history?.order?.invoiceNumber}</td>
                  <td>{history?.accountNumber}</td>
                  <td>{history?.transactionId}</td>
                  <td>{history?.paymentMethod}</td>
                  <td>{currencyFormatter(history?.order?.totalPrice)}</td>
                  <td>
                    <ManualPaymentStatus payment={history} />
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleDelete(history?._id)}>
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
