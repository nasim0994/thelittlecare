import { useEffect, useState, useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useGetDailyOrdersReportQuery } from "@/redux/features/report/reportApi";

type DailyOrderReport = {
  date: string;
  totalOrders: number;
};

export default function DailyOrderReportChart() {
  const { data, isLoading, isError } = useGetDailyOrdersReportQuery({});
  const rawReports: DailyOrderReport[] = useMemo(
    () => data?.data || [],
    [data]
  );

  const [reports, setReports] = useState<DailyOrderReport[]>([]);

  useEffect(() => {
    if (rawReports.length > 0) {
      const filled = fillMissingDates(rawReports);
      setReports(filled);
    }
  }, [rawReports]);

  // Fill missing dates for continuous chart
  const fillMissingDates = (data: DailyOrderReport[]): DailyOrderReport[] => {
    const result: DailyOrderReport[] = [];
    const map = new Map(data.map((d) => [d.date, d.totalOrders]));

    const today = new Date();
    const last30Days = new Date();
    last30Days.setDate(today.getDate() - 29); // include today = 30 days

    for (let d = new Date(last30Days); d <= today; d.setDate(d.getDate() + 1)) {
      const dateStr = d.toISOString().split("T")[0];
      result.push({ date: dateStr, totalOrders: map.get(dateStr) || 0 });
    }

    return result;
  };

  return (
    <Card className="mt-3 w-full">
      <CardHeader>
        <CardTitle>Daily Orders Report</CardTitle>
        <CardDescription>Last 30 days</CardDescription>
      </CardHeader>

      <CardContent>
        {isLoading && (
          <p className="text-center text-sm text-muted-foreground">
            Loading chart...
          </p>
        )}
        {isError && (
          <p className="text-center text-sm text-red-500">
            Failed to load chart data!
          </p>
        )}
        {!isLoading && !isError && reports.length > 0 && (
          <div className="w-full h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={reports}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value: any) => {
                    const d = new Date(value as string);
                    return d.getDate().toString();
                  }}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  allowDecimals={false}
                />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="totalOrders"
                  stroke="var(--secondary)"
                  strokeWidth={3}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
        {!isLoading && !isError && reports.length === 0 && (
          <p className="text-center text-sm text-muted-foreground">
            No order data found
          </p>
        )}
      </CardContent>
    </Card>
  );
}
