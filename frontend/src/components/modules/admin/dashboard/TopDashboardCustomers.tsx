import { useGetDashboardTopCustomersQuery } from "@/redux/features/report/reportApi";
import { currencyFormatter } from "@/utils/currencyFormatter";

export default function TopDashboardCustomers() {
  const { data } = useGetDashboardTopCustomersQuery({});
  const customers = data?.data;

  return (
    <div className="shadow bg-base-100 border text-neutral rounded-lg p-2">
      <h4 className="font-medium mb-2">Top Customers</h4>
      <div className="border rounded-lg">
        <table>
          <tbody>
            {customers?.map(
              (customer: { name: string; totalSpent: number }) => (
                <tr key={customer.name} className="text-sm">
                  <td>{customer.name}</td>
                  <td>{currencyFormatter(customer.totalSpent)}</td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
