import { Box, Typography } from "@mui/material";
import React, { Children, ReactNode } from "react";

interface Props {
  title: string;
  children: ReactNode;
}

const ChartComponent = ({ title, children }: Props) => {
  return (
    <Box
      sx={{
        height: {
          xs: "250px",
          sm: "270px",
          md: "290px",
          lg: "310px",
          xl: "330px",
          xxl: "350px",
        },
        width: "100%",
        bgcolor: "#fff",
        boxShadow: "0px 1px 2px rgba(0, 0, 0, 0.2)",
        display: "flex",
        flexDirection: "column",
        borderRadius: { sm: "8px", md: "12px", lg: "14px", xl: "20px" },
        px: {
          xs: "10px",
          sm: "12px",
          md: "14px",
          lg: "16px",
          xl: "20px",
          xxl: "22px",
        },
        py: {
          xs: "11px",
          sm: "14px",
          md: "16px",
          lg: "18px",
          xl: "22px",
          xxl: "25px",
        },
      }}
    >
      <Typography
        sx={{
          fontWeight: 600,
          color: "#05004E",
          fontSize: { xs: 16, md: 20 },
        }}
      >
        {title}
      </Typography>

      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          mt: "10px",
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default ChartComponent;
