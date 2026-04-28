import { AiOutlinePrinter } from "react-icons/ai";
import { useParams } from "react-router-dom";
import { useGetOrderByIdQuery } from "@/redux/features/order/orderApi";
import Spinner from "@/components/shared/Spinner";
import type { IOrder } from "@/interface/orderInterface";
import { useRef } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useReactToPrint } from "react-to-print";
import FullInvoice from "@/components/modules/admin/order/FullInvoice";
import LabelInvoice from "@/components/modules/admin/order/LabelInvoice";

export default function OrderInvoice() {
  const params = useParams();
  const id = params.id;
  const contentRef = useRef<HTMLDivElement>(null);

  const { data, isLoading } = useGetOrderByIdQuery(id);
  const order: IOrder = data?.data;

  const reactToPrintFn = useReactToPrint({ contentRef });

  if (isLoading) return <Spinner />;

  return (
    <Tabs defaultValue="full">
      <div className="w-full flex items-center justify-between">
        <TabsList>
          <TabsTrigger value="full">Full Invoice</TabsTrigger>
          <TabsTrigger value="label">Label Print</TabsTrigger>
        </TabsList>

        <div className="flex gap-3">
          <button onClick={reactToPrintFn} className="primary_btn">
            <AiOutlinePrinter className="text-lg" />
            Print
          </button>
        </div>
      </div>

      <TabsContent value="full">
        <section ref={contentRef}>
          <FullInvoice order={order} />
        </section>
      </TabsContent>
      <TabsContent value="label">
        <section ref={contentRef}>
          <LabelInvoice order={order} />
        </section>
      </TabsContent>
    </Tabs>
  );
}
