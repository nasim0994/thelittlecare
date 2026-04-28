import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  useDeletePurchaseMutation,
  useGetAllPurchaseQuery,
} from "@/redux/features/purchase/purchaseApi";
import { useState } from "react";
import { AiOutlineDelete, AiOutlinePlusCircle } from "react-icons/ai";
import { BiMessageSquareEdit } from "react-icons/bi";
import { Link } from "react-router-dom";
import moment from "moment";
import type { IPurchase } from "@/interface/purchaseInterface";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";
import toast from "react-hot-toast";
import type { TResponse } from "@/interface/globalInterface";
import { useGetAllSupplierQuery } from "@/redux/features/supplier/supplierApi";
import type { ISupplier } from "@/interface/supplierInterface";
import PaginationWrap from "@/components/PaginationWrap/PaginationWrap";

export default function AllPurchase() {
  const [alertOpen, setAlertOpen] = useState(false);
  const [limit, setLimit] = useState<undefined | number | string>(20);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [sortOrder, setSortOrder] = useState<string>("desc");
  const [filterSupplier, setFilterSupplier] = useState<string>("");
  const [selectedPurchase, setSelectedPurchase] = useState<IPurchase | null>(
    null
  );

  const { data: supplier } = useGetAllSupplierQuery({
    isActive: true,
  });
  const suppliers = supplier?.data || [];

  const { data, isLoading } = useGetAllPurchaseQuery({
    limit,
    page: currentPage,
    sort: `${sortOrder === "desc" ? "-" : ""}createdAt`,
    supplier: filterSupplier,
  });
  const purchases = data?.data || [];

  const [deletePurchase] = useDeletePurchaseMutation();
  const handleDelete = async () => {
    const res = (await deletePurchase(selectedPurchase?._id)) as TResponse;
    if (res?.data?.success) {
      setAlertOpen(false);
      setSelectedPurchase(null);
      toast.success(res?.data?.message || "Purchase deleted successfully!");
    } else {
      toast.error(res?.error?.data?.message || "Failed to delete purchase!");
      console.log(res);
    }
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <section>
      <div className="bg-base-100 p-2 border border-border rounded shadow flex justify-between items-center">
        <div>
          <h2 className="flex flex-wrap items-end sm:gap-1">
            <span className="font-semibold text-xl text-neutral">Purchase</span>
          </h2>
        </div>
        <div>
          <Link to="/admin/purchase/add" className="primary_btn">
            <AiOutlinePlusCircle className="text-base" />
            <span>Add New</span>
          </Link>
        </div>
      </div>

      <div className="mt-2 bg-base-100 p-2 shadow border rounded-[6px]">
        <div className="flex flex-wrap items-center gap-2 text-sm text-neutral">
          <Select value={filterSupplier} onValueChange={setFilterSupplier}>
            <SelectTrigger className="min-w-28 w-max text-[13px]">
              <SelectValue placeholder="Filter by Supplier" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="null">All</SelectItem>
                {suppliers?.map((supplier: ISupplier) => (
                  <SelectItem key={supplier?._id} value={supplier?._id}>
                    {supplier?.name}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <Select value={sortOrder} onValueChange={setSortOrder}>
            <SelectTrigger className="min-w-28 w-max text-[13px]">
              <SelectValue placeholder="Sort by CreateAt" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="desc">Newest First</SelectItem>
                <SelectItem value="asc">Oldest First</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <div className="mt-2 border rounded-[6px] relative overflow-x-auto]">
          <table>
            <thead>
              <tr>
                <th>SL</th>
                <th>Date</th>
                <th>Invoice</th>
                <th>Supplier</th>
                <th>Total Amount</th>
                <th>Paid Amount</th>
                <th>Due Amount</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {purchases?.map((purchase: IPurchase, index: number) => (
                <tr key={purchase?._id}>
                  <td>{index + 1}</td>
                  <td className="whitespace-nowrap">
                    {moment(purchase?.createdAt).format("DD-MMM-YYYY")}
                  </td>
                  <td>INV-{purchase?.invoice}</td>
                  <td>{purchase?.supplier?.name}</td>
                  <td>{purchase?.totalAmount}</td>
                  <td className="text-green-500">{purchase?.paidAmount}</td>
                  <td className="text-red-500">{purchase?.dueAmount}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <Link to={`/admin/purchase/edit/${purchase?._id}`}>
                        <BiMessageSquareEdit className="text-[19px] text-neutral-content hover:text-blue-500 duration-200 cursor-pointer" />
                      </Link>

                      <AlertDialog open={alertOpen} onOpenChange={setAlertOpen}>
                        <AlertDialogTrigger
                          asChild
                          onClick={() => setSelectedPurchase(purchase)}
                        >
                          <AiOutlineDelete className="text-xl text-neutral-content hover:text-red-500 duration-200 cursor-pointer" />
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>
                              Are you absolutely sure this delete this INV-
                              {selectedPurchase?.invoice} Purchase?
                            </AlertDialogTitle>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDelete()}>
                              Continue
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <PaginationWrap
        limit={limit}
        setLimit={setLimit}
        meta={data?.meta}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </section>
  );
}
