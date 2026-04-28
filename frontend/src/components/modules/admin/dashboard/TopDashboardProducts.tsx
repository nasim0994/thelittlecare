import { useGetDashboardTopProductsQuery } from "@/redux/features/report/reportApi";
import { currencyFormatter } from "@/utils/currencyFormatter";
import { Link } from "react-router-dom";

export default function TopDashboardProducts() {
  const { data } = useGetDashboardTopProductsQuery({});
  const products = data?.data;

  return (
    <div className="shadow bg-base-100 border text-neutral rounded-lg p-2">
      <h4 className="font-medium mb-2">Top Products</h4>
      <div className="border rounded-lg">
        <table>
          <tbody>
            {products?.map(
              (product: {
                title: string;
                slug: string;
                totalSalesAmount: number;
                totalQuantitySold: number;
              }) => (
                <tr key={product.slug} className="text-sm">
                  <td>
                    <Link
                      to={`/product/${product?.slug}`}
                      target="_blank"
                      className="hover:text-blue-500 duration-200"
                    >
                      {product?.title?.slice(0, 28)}...
                    </Link>
                  </td>
                  <td>{product.totalQuantitySold}</td>
                  <td>{currencyFormatter(product.totalSalesAmount)}</td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
