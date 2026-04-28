import { BiSolidPencil } from "react-icons/bi";
import { MdDeleteOutline } from "react-icons/md";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  useDeleteFlashSaleMutation,
  useToggleFlashSaleStatusMutation,
} from "@/redux/features/flashSale/flashSaleApi";
import type { IProduct } from "@/interface/productInterface";
import type { TResponse } from "@/interface/globalInterface";

export default function FlashSaleTable({
  flashDeal,
  i,
}: {
  flashDeal: any;
  i: number;
}) {
  const [status, setStatus] = useState(null);

  useEffect(() => {
    setStatus(flashDeal?.isActive);
  }, [flashDeal]);

  const [deleteFlashSale] = useDeleteFlashSaleMutation();
  const [toggleFlashSaleStatus] = useToggleFlashSaleStatusMutation();

  const handleUpdateStatus = async (id: string) => {
    const isConfirm = window.confirm("Are you sure update status?");
    if (isConfirm) {
      const res = (await toggleFlashSaleStatus(id)) as TResponse;
      if (res?.data?.success) {
        toast.success("Status Updated Successfully");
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

  // Delete FlashDeal
  const handleDeleteFlashDeal = async (id: string) => {
    const isConfirm = window.confirm("Are you sure delete this FlashSale");
    if (isConfirm) {
      const result = await deleteFlashSale(id);
      if (result?.data?.success) {
        toast.success("FlashDeal Deleted Successfully");
      } else {
        toast.error(result?.data?.message || "Something went wrong");
        console.log(result);
      }
    }
  };

  return (
    <tr>
      <td>{i + 1}</td>
      <td>{flashDeal?.title}</td>
      <td>
        <div className="flex items-center">
          {flashDeal?.products?.map(
            (product: { product: IProduct }, i: number) => (
              <img
                key={i}
                src={`${import.meta.env.VITE_BACKEND_URL}/${
                  product?.product?.thumbnail
                }`}
                alt={product?.product?.title}
                className={`h-9 w-9 rounded-full border object-cover ${
                  i !== 0 ? "-ml-3" : ""
                }`}
              />
            )
          )}
        </div>
      </td>
      <td>{flashDeal?.startDate}</td>
      <td>{flashDeal?.endDate}</td>
      <td>
        <label className="relative inline-flex cursor-pointer items-center">
          <input
            defaultChecked={!!status}
            type="checkbox"
            value={status ?? ""}
            className="peer sr-only"
            onClick={() => handleUpdateStatus(flashDeal?._id)}
          />
          <div className="peer h-[23px] w-11 rounded-full bg-gray-200 after:absolute after:start-[1px] after:top-[1.5px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-primary peer-checked:after:translate-x-full peer-checked:after:border-white rtl:peer-checked:after:-translate-x-full"></div>
        </label>
      </td>

      <td>
        <div className="flex items-center gap-2">
          <Link
            to={`/admin/promo/flash-sale/edit/${flashDeal?._id}`}
            className="duration-200 hover:text-green-700"
          >
            <BiSolidPencil />
          </Link>
          <button
            onClick={() => handleDeleteFlashDeal(flashDeal?._id)}
            className="text-lg duration-200 hover:text-red-600"
          >
            <MdDeleteOutline />
          </button>
        </div>
      </td>
    </tr>
  );
}
