import { useGetDashboardProductReportQuery } from "@/redux/features/report/reportApi";
import { currencyFormatter } from "@/utils/currencyFormatter";
import { CgProductHunt } from "react-icons/cg";
import { Link } from "react-router-dom";

export default function ActiveProductCard() {
  const { data } = useGetDashboardProductReportQuery({});
  const report = data?.data || {};

  return (
    <div className="shadow border bg-purple-100 text-neutral rounded-lg p-3 flex flex-col justify-between gap-1">
      <div className="flex justify-between items-center">
        <div>
          <Link
            to="/admin/product/all"
            className="text-sm text-neutral-content"
          >
            Total Active Product
          </Link>
          <p className="text-xs text-neutral-content">
            {report?.totalActiveProducts || 0}{" "}
            {report?.totalActiveProducts > 1 ? "items" : "item"}
          </p>
        </div>
        <p className="bg-secondary text-secondary-foreground w-9 h-9 rounded flex justify-center items-center">
          <CgProductHunt className="text-2xl" />
        </p>
      </div>
      <div className="flex justify-between items-center">
        <h3 className="font-medium text-xl">
          {currencyFormatter(report?.totalProductValue || 0)}
        </h3>
      </div>
    </div>
  );
}
