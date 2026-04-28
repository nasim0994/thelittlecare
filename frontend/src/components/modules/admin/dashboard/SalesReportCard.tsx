import { useGetDashboardSalesReportQuery } from "@/redux/features/report/reportApi";
import { currencyFormatter } from "@/utils/currencyFormatter";
import { CgProductHunt } from "react-icons/cg";
import { Link } from "react-router-dom";

export default function SalesReportCard() {
  const { data } = useGetDashboardSalesReportQuery({});
  const report = data?.data || {};

  return (
    <div className="shadow bg-green-100 border text-neutral rounded-lg p-3 flex flex-col justify-between gap-1">
      <div className="flex justify-between items-center">
        <Link to="/admin/report/sales" className="text-sm text-neutral-content">
          Total Sales
        </Link>
        <p>
          <CgProductHunt className="text-2xl" />
        </p>
      </div>
      <div className="flex justify-between items-center">
        <h3 className="font-medium text-xl">
          {currencyFormatter(report?.totalSales || 0)}
        </h3>
        <div className="text-xs text-end">
          <p
            className={
              report?.lastWeekSalesGrowthPercent > 0
                ? "text-green-500"
                : "text-red-500"
            }
          >
            {report?.lastWeekSalesGrowthPercent || 0}%
          </p>
          <p>via last week</p>
        </div>
      </div>
    </div>
  );
}
