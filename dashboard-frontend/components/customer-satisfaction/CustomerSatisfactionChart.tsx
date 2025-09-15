"use client";

import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Box, CircularProgress, Typography } from "@mui/material";
import { useCustomerSatisfaction } from "@/hooks/useCustomerSatisfaction";
import ChartComponent from "../shared/ChartComponent";

const CustomerSatisfactionChart: React.FC = () => {
  const { loading, error, customerSatisfaction } = useCustomerSatisfaction();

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

  // Dummy data if customerSatisfaction is empty
  const chartData = customerSatisfaction?.data || [
    { point: 1, lastMonth: 2800, thisMonth: 3200 },
    { point: 2, lastMonth: 2950, thisMonth: 3800 },
    { point: 3, lastMonth: 3100, thisMonth: 4100 },
    { point: 4, lastMonth: 3250, thisMonth: 4300 },
    { point: 5, lastMonth: 2900, thisMonth: 4600 },
    { point: 6, lastMonth: 3050, thisMonth: 4200 },
    { point: 7, lastMonth: 3004, thisMonth: 4504 },
  ];

  return (
    <ChartComponent title="Customer Satisfaction">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={chartData}
          margin={{ top: 0, right: 0, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="lastMonthGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0095FF" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#0095FF" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="thisMonthGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00E096" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#00E096" stopOpacity={0} />
            </linearGradient>
          </defs>

          <XAxis
            dataKey="point"
            axisLine={false}
            tickLine={false}
            fontSize={"10px"}
          />
          <YAxis axisLine={false} tickLine={false} fontSize={"10px"} />
          <Tooltip />
          <Legend wrapperStyle={{ fontSize: "12px" }} />

          <Area
            type="monotone"
            dataKey="lastMonth"
            stroke="#0095FF"
            strokeWidth={3}
            fill="url(#lastMonthGradient)"
            dot
            name="Last Month"
          />
          <Area
            type="monotone"
            dataKey="thisMonth"
            stroke="#00E096"
            strokeWidth={3}
            fill="url(#thisMonthGradient)"
            dot
            name="This Month"
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartComponent>
  );
};

export default CustomerSatisfactionChart;
