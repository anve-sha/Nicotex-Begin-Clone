'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AreaChart, BarChart, Area, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { ChartTooltipContent, ChartContainer } from '@/components/ui/chart';
import type { HealthMetricWithChart } from '@/lib/types';
import { HeartPulse, Smile, IndianRupee, CigaretteOff } from 'lucide-react';

const iconMap: { [key: string]: React.ElementType } = {
  "Heart Rate": HeartPulse,
  "Lung Capacity": Smile,
  "Money Saved (INR)": IndianRupee,
  "Cigarettes Avoided": CigaretteOff,
};

const chartComponents = {
  "Heart Rate": AreaChart,
  "Lung Capacity": AreaChart,
  "Money Saved (INR)": BarChart,
  "Cigarettes Avoided": BarChart,
}

const seriesComponents = {
  "Heart Rate": Area,
  "Lung Capacity": Area,
  "Money Saved (INR)": Bar,
  "Cigarettes Avoided": Bar,
}

export function HealthMetrics({ data }: { data: HealthMetricWithChart[] }) {
  const chartConfig = {
    value: {
      label: "Value",
      color: "hsl(var(--primary))",
    },
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {data.map((metric) => {
        const Icon = iconMap[metric.name] || HeartPulse;
        const ChartComponent = chartComponents[metric.name] || AreaChart;
        const SeriesComponent = seriesComponents[metric.name] || Area;

        return (
          <Card key={metric.name} className="flex flex-col">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-secondary p-3 rounded-full">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-bold">{metric.name}</CardTitle>
                    <CardDescription>{metric.description}</CardDescription>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold">{metric.value}</p>
                  <p className={`text-sm font-medium ${metric.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                    {metric.change}
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="h-32">
                <ChartContainer config={chartConfig}>
                    <ResponsiveContainer width="100%" height="100%">
                      <ChartComponent data={metric.data} margin={{ top: 5, right: 10, left: -30, bottom: 0 }}>
                        <defs>
                            <linearGradient id={`color${metric.name.replace(/\s/g, '')}`} x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.8}/>
                              <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                        <XAxis
                          dataKey="date"
                          stroke="hsl(var(--muted-foreground))"
                          fontSize={10}
                          tickLine={false}
                          axisLine={false}
                        />
                        <YAxis
                          stroke="hsl(var(--muted-foreground))"
                          fontSize={10}
                          tickLine={false}
                          axisLine={false}
                          tickFormatter={(value) => `${value}`}
                        />
                        <Tooltip
                          cursor={{ fill: 'hsla(var(--accent))' }}
                          content={<ChartTooltipContent indicator="dot" />}
                        />
                        <SeriesComponent
                          dataKey="value"
                          type="monotone"
                          stroke="hsl(var(--primary))"
                          fillOpacity={1}
                          fill={SeriesComponent === Area ? `url(#color${metric.name.replace(/\s/g, '')})` : "hsl(var(--primary))"}
                          strokeWidth={2}
                          dot={false}
                        />
                      </ChartComponent>
                    </ResponsiveContainer>
                </ChartContainer>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
