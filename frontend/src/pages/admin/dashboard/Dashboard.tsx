import ActiveProductCard from "@/components/modules/admin/dashboard/ActiveProductCard";
import OrderReportCard from "@/components/modules/admin/dashboard/OrderReportCard";
import TotalPurchaseCard from "@/components/modules/admin/dashboard/TotalPurchaseCard";
import TopDashboardCategories from "@/components/modules/admin/dashboard/TopDashboardCategories";
import TopDashboardProducts from "@/components/modules/admin/dashboard/TopDashboardProducts";
import TopDashboardCustomers from "@/components/modules/admin/dashboard/TopDashboardCustomers";
import DailyOrderReportChart from "@/components/modules/admin/dashboard/DailyOrderReportChart";
import SalesAnalytics from "@/components/modules/admin/dashboard/SalesAnalytics";
import OrderCountChartByStatus from "@/components/modules/admin/dashboard/OrderCountChartByStatus";

export default function Dashboard() {
  return (
    <div className="grid lg:grid-cols-4 gap-3 items-start">
      <div className="lg:col-span-3">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-1 sm:gap-3">
          <ActiveProductCard />
          <TotalPurchaseCard />
          <OrderReportCard />
        </div>

        <DailyOrderReportChart />

        <SalesAnalytics />
      </div>

      <div className="flex flex-col gap-3">
        <OrderCountChartByStatus />
        <TopDashboardCategories />
        <TopDashboardProducts />
        <TopDashboardCustomers />
      </div>
    </div>
  );
}
