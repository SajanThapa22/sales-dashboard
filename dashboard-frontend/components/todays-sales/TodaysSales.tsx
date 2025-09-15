"use client";

import { useDashboard } from "@/context/DashboardContext";
import { Metric } from "@/lib/types";
import { Box, Typography, Button, Grid } from "@mui/material";
import React, { useState } from "react";
import MetricCard from "./MetricCard";
import {
  IconTotalSales,
  IconTotalOrder,
  IconProductSold,
  IconNewCustomers,
  IconExport,
} from "@/assets/icons";

interface MetricCard {
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  bg: string;
  iconbg: string;
}

const TodaysSales = () => {
  const { metrics } = useDashboard();
  const [metricCards, setMetricCards] = useState<MetricCard[]>([
    { icon: IconTotalSales, bg: "#FFE2E5", iconbg: "#FA5A7D" },
    { icon: IconTotalOrder, bg: "#FFF4DE", iconbg: "#FF947A" },
    { icon: IconProductSold, bg: "#DCFCE7", iconbg: "#3CD856" },
    { icon: IconNewCustomers, bg: "#F3E8FF", iconbg: "#BF83FF" },
  ]);

  return (
    <Box>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
          gap: 2,
        }}
      >
        <Box>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              color: "#05004E",
              fontSize: { xs: 16, md: 20 },
            }}
          >
            Today&apos;s Sales
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "#737791", fontSize: { xs: 12, md: 16 }, mt: 0.5 }}
          >
            Sales Summary
          </Typography>
        </Box>

        <Button
          variant="outlined"
          startIcon={<IconExport style={{ color: "#0F3659" }} />}
          sx={{
            borderColor: "#C3D3E2",
            color: "#0F3659",
            borderRadius: "8px",
            px: 2,
            py: 1,
            textTransform: "none",
            fontSize: { xs: 12, md: 14 },
          }}
        >
          Export
        </Button>
      </Box>

      {/* Metrics Grid */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "12px",
        }}
      >
        {metrics?.map((metric, index) => (
          <MetricCard
            key={metric.id}
            icon={metricCards[index].icon}
            iconbg={metricCards[index].iconbg}
            bg={metricCards[index].bg}
            id={metric.id}
            title={metric.title}
            value={metric.value}
            unit={metric.unit}
            change={metric.change}
          />
        ))}
      </Box>
    </Box>
  );
};

export default TodaysSales;
