import { useGetDashboardOrderReportQuery } from "@/redux/features/report/reportApi";
import { CgProductHunt } from "react-icons/cg";
import { Link } from "react-router-dom";

export default function OrderReportCard() {
  const { data } = useGetDashboardOrderReportQuery({});
  const report = data?.data || {};

  return (
    <div className="shadow bg-pink-100 border text-neutral rounded-lg p-3 flex flex-col justify-between gap-1">
      <div className="flex justify-between items-center">
        <Link to="/admin/order/all" className="text-sm text-neutral-content">
          Total Order
        </Link>
        <p>
          <CgProductHunt className="text-2xl" />
        </p>
      </div>
      <div className="flex justify-between items-center">
        <h3 className="font-medium text-xl">{report?.totalOrders}</h3>
        <div className="text-xs text-end">
          <p
            className={
              report?.lastWeekGrowthPercent > 0
                ? "text-green-500"
                : "text-red-500"
            }
          >
            {report?.lastWeekGrowthPercent}%
          </p>
          <p>via last week</p>
        </div>
      </div>
    </div>
  );
}
