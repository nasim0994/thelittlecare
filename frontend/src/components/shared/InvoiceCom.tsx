import type { IOrder } from "@/interface/orderInterface";
import { useGetOrderByIdQuery } from "@/redux/features/order/orderApi";
import FullInvoice from "../modules/admin/order/FullInvoice";
import Spinner from "./Spinner";

export default function InvoiceCom({ orderId }: { orderId: string }) {
  const { data, isLoading } = useGetOrderByIdQuery(orderId);
  const order: IOrder = data?.data;

  if (isLoading) return <Spinner />;

  return <FullInvoice order={order} />;
}
