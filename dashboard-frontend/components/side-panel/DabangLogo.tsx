import { IconDabang } from "@/assets/icons";
import { Box, Typography } from "@mui/material";
import React from "react";

const DabangLogo = () => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: { xs: "20px", sm: "24px" }, // optional responsive gap
      }}
    >
      <Box
        sx={{
          bgcolor: "primary.main",
          display: "flex",
          alignItems: "center",
          p: { xs: "12px", sm: "15px" }, // optional responsive padding
          borderRadius: "8px",
        }}
      >
        <IconDabang
          sx={{
            color: "#ffffff",
            fontSize: { xs: "20px", sm: "24px" }, // optional icon scaling
          }}
        />
      </Box>
      <Typography
        fontWeight="600"
        color="#151d48"
        sx={{
          fontSize: { xs: "14px", md: "24px", xl: "26px" }, // 28px normally, 24px on xl
        }}
      >
        Dabang
      </Typography>
    </Box>
  );
};

export default DabangLogo;
