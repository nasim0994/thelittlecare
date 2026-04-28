import {
  useGetDashboardSalesReportQuery,
  useGetShippingRevenueQuery,
  useGetTotalDiscountAmountQuery,
  useGetTotalOrderPurchaseAmountQuery,
} from "@/redux/features/report/reportApi";
import { currencyFormatter } from "@/utils/currencyFormatter";
import {
  DollarSign,
  Percent,
  ShoppingCart,
  Truck,
  CreditCard,
  Package,
  PieChart,
  TrendingUp,
} from "lucide-react";

export default function SalesAnalytics() {
  const { data: grossSales } = useGetDashboardSalesReportQuery({});
  const { data: discount } = useGetTotalDiscountAmountQuery({});
  const { data: shipping } = useGetShippingRevenueQuery({});
  const { data: purchase } = useGetTotalOrderPurchaseAmountQuery({});

  const netSales = grossSales?.data?.totalSales - (discount?.data || 0);
  const totalRevenue = netSales + (shipping?.data || 0);
  const totalPurchase = purchase?.data || 0;
  const netProfit = totalRevenue - totalPurchase;
  const profitMargin = Math.round(
    totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0
  );

  return (
    <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-3">
      {/* Gross Sales */}
      <div className="shadow bg-blue-100 text-neutral rounded-lg p-4">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm text-neutral-content">Gross Sales</p>
            <h3 className="font-medium text-lg mt-1">
              {currencyFormatter(grossSales?.data?.totalSales || 0)}
            </h3>
          </div>
          <div className="w-9 h-9 bg-blue-200 rounded-lg flex items-center justify-center">
            <DollarSign size={20} />
          </div>
        </div>
      </div>

      {/* Discount */}
      <div className="shadow bg-red-100 text-neutral rounded-lg p-4">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm text-neutral-content">Discount</p>
            <h3 className="font-medium text-lg mt-1">
              {currencyFormatter(discount?.data)}
            </h3>
          </div>
          <div className="w-9 h-9 bg-red-200 rounded-lg flex items-center justify-center">
            <Percent size={20} />
          </div>
        </div>
      </div>

      {/* Net Sales */}
      <div className="shadow bg-green-100 text-neutral rounded-lg p-4">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm text-neutral-content">Net Sales</p>
            <h3 className="font-medium text-lg mt-1">
              {currencyFormatter(netSales)}
            </h3>
          </div>
          <div className="w-9 h-9 bg-green-200 rounded-lg flex items-center justify-center">
            <ShoppingCart size={20} />
          </div>
        </div>
      </div>

      {/* Shipping Revenue */}
      <div className="shadow bg-yellow-100 text-neutral rounded-lg p-4">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm text-neutral-content">Shipping Revenue</p>
            <h3 className="font-medium text-lg mt-1">
              {currencyFormatter(shipping?.data)}
            </h3>
          </div>
          <div className="w-9 h-9 bg-yellow-200 rounded-lg flex items-center justify-center">
            <Truck size={20} />
          </div>
        </div>
      </div>

      {/* Total Revenue */}
      <div className="shadow bg-purple-100 text-neutral rounded-lg p-4">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm text-neutral-content">Total Revenue</p>
            <h3 className="font-medium text-lg mt-1">
              {currencyFormatter(totalRevenue)}
            </h3>
          </div>
          <div className="w-9 h-9 bg-purple-200 rounded-lg flex items-center justify-center">
            <CreditCard size={20} />
          </div>
        </div>
      </div>

      {/* Purchase Cost */}
      <div className="shadow bg-orange-100 text-neutral rounded-lg p-4">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm text-neutral-content">Purchase Cost</p>
            <h3 className="font-medium text-lg mt-1">
              {currencyFormatter(totalPurchase)}
            </h3>
          </div>
          <div className="w-9 h-9 bg-orange-200 rounded-lg flex items-center justify-center">
            <Package size={20} />
          </div>
        </div>
      </div>

      {/* Net Profit */}
      <div className="shadow bg-teal-100 text-neutral rounded-lg p-4">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm text-neutral-content">Net Profit</p>
            <h3 className="font-medium text-lg mt-1">
              {currencyFormatter(netProfit)}
            </h3>
          </div>
          <div className="w-9 h-9 bg-teal-200 rounded-lg flex items-center justify-center">
            <TrendingUp size={20} />
          </div>
        </div>
      </div>

      {/* Profit Margin */}
      <div className="shadow bg-pink-100 text-neutral rounded-lg p-4">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm text-neutral-content">Profit Margin</p>
            <h3 className="font-medium text-lg mt-1">{profitMargin}%</h3>
          </div>
          <div className="w-9 h-9 bg-pink-200 rounded-lg flex items-center justify-center">
            <PieChart size={20} />
          </div>
        </div>
      </div>
    </div>
  );
}
