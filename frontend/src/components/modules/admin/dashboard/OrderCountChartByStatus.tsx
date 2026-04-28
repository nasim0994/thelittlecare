import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { useGetOrderCountByStatusQuery } from "@/redux/features/report/reportApi";

export default function OrderCountChartByStatus() {
    const { data, isLoading } = useGetOrderCountByStatusQuery({});
    const orderCounts = data?.data || [];

    console.log(orderCounts);


    const totalOrders = orderCounts.reduce((acc: number, item: any) => acc + item.count, 0);

    const COLORS: { [key: string]: string } = {
        pending: "#facc15",
        confirm: "#3b82f6",
        readyToShip: "#0ea5e9",
        shipped: "#f97316",
        delivered: "#10b981",
        cancelled: "#ef4444",
        returned: "#8b5cf6",
    };

    if (isLoading) return <div className="p-10 text-center text-gray-500">Loading Dashboard...</div>;

    return (
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center gap-4 max-w-3xl">
            <div className="relative w-full h-48">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={orderCounts}
                            cx="50%"
                            cy="50%"
                            innerRadius={75}
                            outerRadius={95}
                            paddingAngle={8}
                            dataKey="count"
                            nameKey="status"
                        >
                            {orderCounts?.map((entry: any, index: number) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={COLORS[entry.status] || "#cbd5e1"}
                                    stroke="none"
                                />
                            ))}
                        </Pie>
                        <Tooltip />
                    </PieChart>
                </ResponsiveContainer>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-gray-400 text-xs font-bold uppercase tracking-wider">Total Orders</span>
                    <span className="text-3xl font-extrabold text-gray-800">{totalOrders}</span>
                </div>
            </div>

            <div className="flex-1 space-y-3 w-full">
                {orderCounts?.map((item: any, index: number) => {
                    const percentage = totalOrders > 0 ? ((item.count / totalOrders) * 100).toFixed(1) : 0;
                    const statusColor = COLORS[item.status.toLowerCase()] || "#cbd5e1";

                    return (
                        <div key={index} className="flex flex-col border-l-4 pl-4" style={{ borderColor: statusColor }}>
                            <div className="flex justify-between items-center">
                                <h4 className="font-medium capitalize text-sm">{item.status}</h4>
                                <span className="text-xs px-2 py-1 rounded-full bg-gray-50 text-gray-500">
                                    {item.count} items
                                </span>
                            </div>
                            <div className="flex items-baseline gap-2">
                                <span className="text-sm text-neutral-content">{percentage}%</span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}