import { Link } from "react-router-dom";
import { BiCartDownload } from "react-icons/bi";
import { useGetDashboardPurchaseReportQuery } from "@/redux/features/report/reportApi";
import { currencyFormatter } from "@/utils/currencyFormatter";

export default function TotalPurchaseCard() {
  const { data } = useGetDashboardPurchaseReportQuery({});
  const report = data?.data || {};

  return (
    <div className="shadow bg-blue-100 border text-neutral rounded-lg p-3 flex flex-col justify-between gap-1">
      <div className="flex justify-between items-center">
        <div>
          <Link
            to="/admin/purchase/all"
            className="text-sm text-neutral-content"
          >
            Total Purchase
          </Link>
          <p className="text-xs text-neutral-content">
            {report?.totalPurchases || 0}
          </p>
        </div>
        <p>
          <BiCartDownload className="text-2xl" />
        </p>
      </div>
      <div className="flex justify-between items-center">
        <h3 className="font-medium text-xl">
          {currencyFormatter(report?.totalPurchaseAmount || 0)}
        </h3>
      </div>
    </div>
  );
}
