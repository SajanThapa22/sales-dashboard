import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { dabangProBg } from "@/assets/images";
import { IconFilledDabang } from "@/assets/icons";

const DabangPro = () => {
  return (
    <Box
      sx={{
        backgroundImage: `url(${dabangProBg.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        borderRadius: "20px",
        px: { sm: "12px", md: "18px", lg: "24px", xl: "30px", xxl: "40px" },
        py: { sm: "10px", md: "14px", lg: "18px", xl: "22px", xxl: "30px" },
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        mt: "50px",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          gap: "8px",
          borderRadius: "12px",
          px: 2,
          py: 1.5,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: "rgba(255,255,255,0.9)",
            borderRadius: "16px",
            p: "10px",
          }}
        >
          <IconFilledDabang width={24} height={24} />
        </Box>
        <Typography
          sx={{
            fontWeight: 600,
            fontSize: "20px",
            color: "#FFFFFF",
          }}
        >
          Dabang Pro
        </Typography>
        <Typography
          sx={{
            fontSize: "12px",
            color: "rgba(255,255,255,0.8)",
          }}
        >
          Get access to all features on tetumbas
        </Typography>
      </Box>

      <Button
        variant="contained"
        sx={{
          borderRadius: "8px",
          py: "8px",
          px: "38px",
          fontSize: "16px",
          color: "primary.main",
          bgcolor: "white",
          alignSelf: "flex-start",
          mt: "24px",
          textTransform: "none",
          boxShadow: "none",
          fontWeight: 600,
          mx: "auto",
        }}
      >
        Get Pro
      </Button>
    </Box>
  );
};

export default DabangPro;
