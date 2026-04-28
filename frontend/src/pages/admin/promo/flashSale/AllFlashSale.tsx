import { Link } from "react-router-dom";
import type { IFlashSale } from "@/interface/flashSaleInterface";
import { useGetFlashSaleQuery } from "@/redux/features/flashSale/flashSaleApi";
import FlashSaleTable from "./FlashSaleTable";

export default function AllFlashSale() {
  const { data, isLoading } = useGetFlashSaleQuery({});

  let content = null;

  if (!isLoading && data?.data?.length > 0) {
    content = data?.data?.map((flashDeal: IFlashSale, i: number) => (
      <FlashSaleTable key={flashDeal?._id} flashDeal={flashDeal} i={i} />
    ));
  }

  return (
    <div>
      <div className="bg-base-100 p-2 border border-border rounded shadow flex justify-between items-center">
        <h2 className="font-medium text-neutral">All Flash Sale</h2>
        <div>
          <Link to="/admin/promo/flash-sale/add" className="primary_btn">
            Add Flash Sale
          </Link>
        </div>
      </div>

      <div className="mt-2 relative overflow-x-auto shadow-lg">
        <table className="dashboard_table">
          <thead>
            <tr>
              <th>SL</th>
              <th>Title</th>
              <th>Total Products</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>{content}</tbody>
        </table>
      </div>
    </div>
  );
}
