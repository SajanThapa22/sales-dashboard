"use client";
import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Box, CircularProgress, Typography } from "@mui/material";
import { VisitorInsights } from "@/lib/types";
import { useVisitorInsights } from "@/hooks/useVisitorInsights";
import { useDashboard } from "@/context/DashboardContext";
import ChartComponent from "../shared/ChartComponent";

interface Props {
  visitorInsights: VisitorInsights;
}

const VisitorInsightsChart = () => {
  const { loading, error } = useVisitorInsights();
  const { visitorInsights } = useDashboard();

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

  if (!visitorInsights) return null;

  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  // Transform backend data into Recharts-friendly array
  const chartData = months.map((month, idx) => ({
    month,
    loyal: visitorInsights.series.loyal[idx],
    newCustomers: visitorInsights.series.newCustomers[idx],
    unique: visitorInsights.series.unique[idx],
  }));

  return (
    <ChartComponent title="Visitor Insights">
      <ResponsiveContainer width="100%" height={"100%"}>
        <LineChart
          data={chartData}
          margin={{ top: 0, right: 0, left: 0, bottom: 0 }}
        >
          {/* <CartesianGrid strokeDasharray="3 3" /> */}
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 10 }}
          />
          <YAxis
            domain={[0, 400]}
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 10 }}
          />
          <Tooltip />
          <Legend content={<CustomLegend />} />
          <Line
            type="natural"
            dataKey="loyal"
            stroke="#A700FF"
            strokeWidth={4}
            dot={false}
            name="Loyal Customers"
          />
          <Line
            type="natural"
            dataKey="newCustomers"
            stroke="#EF4444"
            strokeWidth={4}
            dot={false}
            name="New Customers"
          />
          <Line
            type="natural"
            dataKey="unique"
            stroke="#3CD856"
            strokeWidth={4}
            dot={false}
            name="Unique Customers"
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartComponent>
  );
};

export default VisitorInsightsChart;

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
