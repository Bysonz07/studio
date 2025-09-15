"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { stockLevelData } from "@/lib/data"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useState, useMemo, useEffect } from "react"
import { sub, format, parseISO } from "date-fns"

const chartConfig = {
  GPU: {
    label: "GPU",
    color: "hsl(var(--chart-1))",
  },
  RAM: {
    label: "RAM",
    color: "hsl(var(--chart-2))",
  },
  CPU: {
    label: "CPU",
    color: "hsl(var(--chart-3))",
  },
} satisfies ChartConfig

type TimeRange = '1w' | '1m' | '3m';

export function StockLevelChart() {
  const [timeRange, setTimeRange] = useState<TimeRange>('1m');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const filteredData = useMemo(() => {
    if (!isClient) return [];
    
    const now = new Date();
    let startDate: Date;

    switch (timeRange) {
      case '1w':
        startDate = sub(now, { weeks: 1 });
        break;
      case '1m':
        startDate = sub(now, { months: 1 });
        break;
      case '3m':
      default:
        startDate = sub(now, { months: 3 });
        break;
    }
    
    return stockLevelData.filter(item => {
        try {
            const itemDate = parseISO(item.date);
            return itemDate >= startDate;
        } catch (e) {
            console.error('Invalid date format:', item.date, e);
            return false;
        }
    });
  }, [timeRange, isClient]);

  if (!isClient) {
    return (
      <div className="flex items-center justify-center min-h-[200px] w-full sm:min-h-[300px]">
        {/* You can add a loader here if you want */}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-end">
        <Tabs value={timeRange} onValueChange={(value) => setTimeRange(value as TimeRange)} className="w-auto">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="1w">1 Week</TabsTrigger>
            <TabsTrigger value="1m">1 Month</TabsTrigger>
            <TabsTrigger value="3m">3 Months</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <ChartContainer config={chartConfig} className="min-h-[200px] w-full sm:min-h-[300px]">
        <ResponsiveContainer>
          <LineChart
            accessibilityLayer
            data={filteredData}
            margin={{
              left: 12,
              right: 12,
              top: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => {
                try {
                  return format(parseISO(value), 'MMM d')
                } catch {
                  return ''
                }
              }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <ChartLegend content={<ChartLegendContent />} />
            <Line
              dataKey="GPU"
              type="monotone"
              stroke="var(--color-GPU)"
              strokeWidth={2.5}
              dot={false}
            />
            <Line
              dataKey="RAM"
              type="monotone"
              stroke="var(--color-RAM)"
              strokeWidth={2.5}
              dot={false}
            />
            <Line
              dataKey="CPU"
              type="monotone"
              stroke="var(--color-CPU)"
              strokeWidth={2.5}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  );
}
