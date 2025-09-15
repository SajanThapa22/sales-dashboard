"use client";

import React from "react";
import { Box, Typography } from "@mui/material";

interface Props {
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  iconbg: string;
  bg: string;
  id: string;
  title: string;
  value: string;
  unit: string;
  change: string;
}

const MetricCard = ({
  icon: Icon,
  iconbg,
  bg,
  id,
  title,
  value,
  unit,
  change,
}: Props) => {
  const parsedValue = parseInt(value);

  return (
    <Box
      sx={{
        p: { xs: 0.3, sm: 0.4, md: 0.7, lg: 1.5, xl: 2, xxl: 3 },
        bgcolor: bg,
        borderRadius: "16px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Icon */}
      <Box
        sx={{
          width: { xs: 40, sm: 50 }, // responsive size
          height: { xs: 40, sm: 50 },
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          bgcolor: iconbg,
        }}
      >
        <Icon />
      </Box>

      {/* Content */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: { xs: 0.3, sm: 0.4, lg: 0.5 },
          mt: { xs: 0.3, sm: 0.4, md: 0.5, lg: 0.8, xl: 1, xxl: 1.5 },
        }}
      >
        <Typography
          sx={{
            fontWeight: 600,
            fontSize: { xs: "16px", sm: "18px", lg: "20px", xl: "24px" },
            color: "#151D48",
          }}
        >
          {parsedValue >= 1000 ? `$${parsedValue / 1000}k` : `${unit}${value}`}
        </Typography>

        <Typography
          sx={{
            fontSize: { xs: "10px", sm: "12px", lg: "14px", xl: "16px" },
            fontWeight: 500,
            color: "#425166",
          }}
        >
          {title}
        </Typography>

        <Typography
          sx={{
            fontSize: { xs: "8px", lg: "10px", xl: "12px" },
            fontWeight: 500,
            color: "#4079ED",
          }}
        >
          {`+${change} from yesterday`}
        </Typography>
      </Box>
    </Box>
  );
};

export default MetricCard;
