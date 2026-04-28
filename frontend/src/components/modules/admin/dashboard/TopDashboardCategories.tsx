import { useGetDashboardTopCategoriesQuery } from "@/redux/features/report/reportApi";
import { currencyFormatter } from "@/utils/currencyFormatter";

export default function TopDashboardCategories() {
  const { data } = useGetDashboardTopCategoriesQuery({});
  const categories = data?.data;

  return (
    <div className="shadow bg-base-100 border text-neutral rounded-lg p-2">
      <h4 className="font-medium mb-2">Top Categories</h4>
      <div className="border rounded-lg">
        <table>
          <tbody>
            {categories?.map(
              (category: { name: string; totalSales: number }) => (
                <tr key={category.name} className="text-sm">
                  <td>{category.name}</td>
                  <td>{currencyFormatter(category.totalSales)}</td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
