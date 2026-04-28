import OrderCard from "@/components/modules/account/order/OrderCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import usePageView from "@/hooks/usePageView";
import type { IOrder } from "@/interface/orderInterface";
import { useGetAllOrderQuery } from "@/redux/features/order/orderApi";
import { useAppSelector } from "@/redux/hook/hooks";
import { useState } from "react";

export default function MyOrders() {
  usePageView("My Orders");
  window.scrollTo(0, 0);
  const { loggedCustomer } = useAppSelector((state) => state.customer);
  const [activeTab, setActiveTab] = useState("all");

  const { data, isLoading } = useGetAllOrderQuery({
    customer: loggedCustomer?._id,
    status:
      activeTab == "complete"
        ? "delivered"
        : activeTab == "pending"
        ? "pending"
        : "",
  });

  const orders = data?.data || [];

  const renderOrders = (emptyText: string) => {
    if (isLoading) return <p>Loading...</p>;
    if (orders?.length === 0) return <p>{emptyText}</p>;
    return (
      <div className="flex flex-col gap-2">
        {orders?.map((order: IOrder) => (
          <OrderCard key={order?._id} order={order} />
        ))}
      </div>
    );
  };

  return (
    <section>
      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all" onClick={() => setActiveTab("all")}>
            All Orders
          </TabsTrigger>
          <TabsTrigger value="pending" onClick={() => setActiveTab("pending")}>
            Pending Orders
          </TabsTrigger>
          <TabsTrigger
            value="complete"
            onClick={() => setActiveTab("complete")}
          >
            Complete Orders
          </TabsTrigger>
        </TabsList>
        <TabsContent value="all">
          {renderOrders("No orders found.")}
        </TabsContent>
        <TabsContent value="complete">
          {renderOrders("No completed orders.")}
        </TabsContent>
        <TabsContent value="pending">
          {renderOrders("No pending orders.")}
        </TabsContent>
      </Tabs>
    </section>
  );
}
