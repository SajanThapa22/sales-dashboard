"use client";
import React from "react";
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Box, CircularProgress, Typography } from "@mui/material";
import { useTargetReality } from "@/hooks/useTargetReality";
import { useDashboard } from "@/context/DashboardContext";
import { IconRealitySales, IconTargetSales } from "@/assets/icons";
import ChartComponent from "../shared/ChartComponent";

const TargetRealityChart = () => {
  const { loading, error } = useTargetReality();
  const { targetReality } = useDashboard();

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

  if (!targetReality) return null;

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"];

  const chartData = months.map((month, idx) => ({
    month,
    realitySales: targetReality.reality[idx],
    targetSales: targetReality.target[idx],
  }));

  const realityTotal = targetReality.reality.reduce((sum, val) => sum + val, 0);
  const targetTotal = targetReality.target.reduce((sum, val) => sum + val, 0);

  return (
    <ChartComponent title="Target vs Reality">
      <ResponsiveContainer height={"100%"}>
        <BarChart
          data={chartData}
          margin={{ top: 0, right: 0, left: 0, bottom: 0 }}
        >
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 10 }}
          />
          <Tooltip
            formatter={(value) => [value, ""]}
            labelFormatter={(label) => `${label}`}
          />
          <Bar
            dataKey="realitySales"
            fill="#4AB58E"
            name="Reality Sales"
            radius={[3, 3, 0, 0]}
            barSize={18}
          />
          <Bar
            dataKey="targetSales"
            fill="#FFCF00"
            name="Target Sales"
            radius={[3, 3, 0, 0]}
            barSize={18}
          />
        </BarChart>
      </ResponsiveContainer>

      {/* Custom Legend */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mt: 2,
          px: 2,
        }}
      >
        {/* Reality Sales Legend */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <IconRealitySales />
          <Box>
            <Typography sx={{ fontSize: 12, fontWeight: 500, color: "#000" }}>
              Reality Sales
            </Typography>
            <Typography sx={{ fontSize: 10, color: "#666" }}>Global</Typography>
          </Box>
          <Typography
            sx={{ fontSize: 14, fontWeight: 600, color: "#000", ml: 2 }}
          >
            {realityTotal.toFixed(1)}
          </Typography>
        </Box>

        {/* Target Sales Legend */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <IconTargetSales />
          <Box>
            <Typography sx={{ fontSize: 12, fontWeight: 500, color: "#000" }}>
              Target Sales
            </Typography>
            <Typography sx={{ fontSize: 10, color: "#666" }}>
              Commercial
            </Typography>
          </Box>
          <Typography
            sx={{ fontSize: 14, fontWeight: 600, color: "#000", ml: 2 }}
          >
            {targetTotal.toFixed(1)}
          </Typography>
        </Box>
      </Box>
    </ChartComponent>
  );
};

export default TargetRealityChart;
