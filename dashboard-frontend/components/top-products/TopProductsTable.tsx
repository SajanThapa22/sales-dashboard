"use client";
import React from "react";
import { Box, CircularProgress, Typography } from "@mui/material";
import { TopProduct } from "@/lib/types";
import { useTopProducts } from "@/hooks/useTopProducts";
import ChartComponent from "../shared/ChartComponent";
import { useDashboard } from "@/context/DashboardContext";

interface Props {
  topProducts: TopProduct;
}

const TopProductsTable = () => {
  const { loading, error } = useTopProducts();
  const { topProducts } = useDashboard();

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

  if (!topProducts) return null;

  const productsColors = [
    {
      color: "#0095FF",
    },
    {
      color: "#00E096",
    },
    {
      color: "#884DFF",
    },
    {
      color: "#FF8F0D",
    },
  ];

  const getProgressBarColor = (index: number) => {
    const colors = ["#0095FF", "#00E096", "#884DFF", "#FF8F0D"];
    return colors[index];
  };

  const getSalesBoxStyle = (color: string) => ({
    padding: "4px 12px",
    borderRadius: "8px",
    border: `1px solid ${color}`,
    backgroundColor: `${color}20`,
    color: color,
    fontSize: "14px",
    fontWeight: 500,
    display: "inline-block",
  });

  return (
    <ChartComponent title="Top Products">
      <Box
        sx={{
          flex: 1,
          overflowY: "scroll",
        }}
      >
        <Box>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              overflow: "scroll",
            }}
          >
            <thead>
              <tr>
                <th
                  style={{
                    padding: "12px 12px",
                    textAlign: "left",
                    fontSize: "13px",
                    color: "#96A5B8",
                    fontWeight: 400,
                    borderBottom: "1px solid #E5E7EB",
                  }}
                >
                  #
                </th>
                <th
                  style={{
                    padding: "12px 12px",
                    textAlign: "left",
                    fontSize: "13px",
                    color: "#96A5B8",
                    fontWeight: 400,
                    borderBottom: "1px solid #E5E7EB",
                  }}
                >
                  Name
                </th>
                <th
                  style={{
                    padding: "12px 12px",
                    textAlign: "left",
                    fontSize: "13px",
                    color: "#96A5B8",
                    fontWeight: 400,
                    borderBottom: "1px solid #E5E7EB",
                  }}
                >
                  Popularity
                </th>
                <th
                  style={{
                    padding: "12px 12px",
                    textAlign: "left",
                    fontSize: "13px",
                    color: "#96A5B8",
                    fontWeight: 400,
                    borderBottom: "1px solid #E5E7EB",
                  }}
                >
                  Sales
                </th>
              </tr>
            </thead>
            <tbody>
              {topProducts.map((product, index) => {
                const progressColor = getProgressBarColor(index);
                return (
                  <tr key={product.id}>
                    <td
                      style={{
                        padding: "12px 12px",
                        fontSize: "14px",
                        color: "#444A6D",
                        borderBottom: "1px solid #F3F4F6",
                      }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </td>
                    <td
                      style={{
                        padding: "12px 12px",
                        fontSize: "14px",
                        color: "#444A6D",
                        borderBottom: "1px solid #F3F4F6",
                      }}
                    >
                      {product.name}
                    </td>
                    <td
                      style={{
                        padding: "12px 12px",
                        borderBottom: "1px solid #F3F4F6",
                      }}
                    >
                      <Box sx={{ width: "100%", maxWidth: 120 }}>
                        <Box
                          sx={{
                            width: "100%",
                            height: "4px",
                            /* ← changed: use a very light version of the progress color */
                            backgroundColor: `${progressColor}20`,
                            borderRadius: "8px",
                            overflow: "hidden",
                          }}
                        >
                          <Box
                            sx={{
                              width: `${product.percentage}%`,
                              height: "100%",
                              backgroundColor: progressColor,
                              borderRadius: 4,
                            }}
                          />
                        </Box>
                      </Box>
                    </td>
                    <td
                      style={{
                        padding: "12px 12px",
                        borderBottom: "1px solid #F3F4F6",
                      }}
                    >
                      <div style={getSalesBoxStyle(getProgressBarColor(index))}>
                        {product.sales}%
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Box>
      </Box>
    </ChartComponent>
  );
};

export default TopProductsTable;
