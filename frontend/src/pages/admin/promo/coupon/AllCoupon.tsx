import { AiOutlineDelete } from "react-icons/ai";
import { AiOutlineEdit } from "react-icons/ai";
import { Link } from "react-router";
import type { TResponse } from "@/interface/globalInterface";
import toast from "react-hot-toast";
import {
  useDeleteCouponMutation,
  useGetAllCouponQuery,
} from "@/redux/features/coupon/couponApi";
import type { ICoupon } from "@/interface/couponInterface";

export default function AllCoupon() {
  const { data } = useGetAllCouponQuery({});
  const coupons = data?.data || [];

  const [deleteCoupon] = useDeleteCouponMutation();
  const handleDelete = async (id: string) => {
    const isConfirm = window.confirm(
      "Are you sure you want to delete this Coupon?"
    );
    if (isConfirm) {
      const res = (await deleteCoupon(id)) as TResponse;
      if (res?.data?.success) {
        toast.success(res?.data?.message || "Coupon deleted successfully!");
      } else {
        toast.error(
          Array.isArray(res?.error?.data?.error) &&
            res?.error?.data?.error.length > 0
            ? `${res?.error?.data?.error[0]?.path || ""} ${
                res?.error?.data?.error[0]?.message || ""
              }`.trim()
            : res?.error?.data?.message || "Something went wrong!"
        );
        console.log(res);
      }
    }
  };

  return (
    <section>
      <div className="bg-base-100 p-2 border border-border rounded shadow flex justify-between items-center">
        <h2 className="font-medium text-neutral">All Coupons</h2>
        <div>
          <Link to="/admin/promo/coupon/add" className="primary_btn">
            Add Coupon
          </Link>
        </div>
      </div>

      <div className="mt-1 bg-base-100 border border-border rounded-lg shadow text-neutral">
        <div className="relative overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>SL</th>
                <th>Code</th>
                <th>Minimum Shipping Amount</th>
                <th>Discount</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {coupons?.map((coupon: ICoupon, i: number) => (
                <tr key={coupon?._id}>
                  <td>{i + 1}</td>
                  <td>{coupon?.code}</td>
                  <td>{coupon?.minimumShopping}৳</td>
                  <td>
                    {coupon?.discount}
                    {coupon?.discountType === "percentage" ? "%" : "৳"}
                  </td>
                  <td>{coupon?.startDate}</td>
                  <td>{coupon?.endDate}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <Link to={`/admin/promo/coupon/edit/${coupon?._id}`}>
                        <AiOutlineEdit />
                      </Link>
                      <button onClick={() => handleDelete(coupon?._id)}>
                        <AiOutlineDelete />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
