"use client";
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Box, CircularProgress, Typography } from "@mui/material";
import { Revenue } from "@/lib/types";
import { useRevenue } from "@/hooks/useRevenue";
import ChartComponent from "../shared/ChartComponent";
import { useDashboard } from "@/context/DashboardContext";

interface Props {
  revenue: Revenue;
}

const RevenueChart = () => {
  const { loading, error } = useRevenue();
  const { revenue } = useDashboard();

  if (loading)
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height={400}
      >
        <CircularProgress />
      </Box>
    );

  if (error)
    return (
      <Typography color="error" variant="body1">
        {error}
      </Typography>
    );

  if (!revenue) return null;

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  // Transform backend data into Recharts-friendly array
  const chartData = days.map((day, idx) => ({
    day,
    onlineSales: revenue.online[idx],
    offlineSales: revenue.offline[idx],
  }));

  return (
    <ChartComponent title="Total Revenue">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          margin={{ top: 0, right: 0, left: 0, bottom: 0 }}
        >
          <CartesianGrid vertical={false} horizontal={true} />
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 10 }}
          />
          <YAxis
            domain={[0, 25000]}
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 10 }}
            tickFormatter={(value) => `${value / 1000}k`}
          />
          <Tooltip
            formatter={(value) => [
              `$${(value as number).toLocaleString()}`,
              "",
            ]}
            labelFormatter={(label) => `${label}`}
          />
          <Legend content={<CustomLegend />} />
          <Bar
            dataKey="onlineSales"
            fill="#0095FF"
            name="Online Sales"
            radius={[2, 2, 0, 0]}
            barSize={16}
          />
          <Bar
            dataKey="offlineSales"
            fill="#00E096"
            name="Offline Sales"
            radius={[2, 2, 0, 0]}
            barSize={16}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartComponent>
  );
};

export default RevenueChart;

const CustomLegend = ({ payload }: any) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: 16,
        marginTop: 16,
      }}
    >
      {payload.map((entry: any, index: number) => (
        <div
          key={index}
          style={{ display: "flex", alignItems: "center", gap: 6 }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 2,
              backgroundColor: entry.color,
            }}
          />
          <span style={{ color: "#000", fontSize: 12 }}>{entry.value}</span>
        </div>
      ))}
    </div>
  );
};
