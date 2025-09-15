"use client";

import { Box } from "@mui/material";
import React from "react";
import DabangLogo from "./DabangLogo";
import {
  IconChartline,
  IconDabang,
  IconLeaderboard,
  IconMessage,
  IconProducts,
  IconSetting,
  IconShoppingCart,
  IconSignout,
} from "@/assets/icons";
import SidePanelItem from "./SidePanelItem";
import DabangPro from "./DabangPro";

const SidePanelData = [
  { name: "dashboard", icon: IconDabang },
  { name: "leaderboard", icon: IconLeaderboard },
  { name: "orders", icon: IconShoppingCart },
  { name: "products", icon: IconProducts },
  { name: "sales report", icon: IconChartline },
  { name: "messages", icon: IconMessage },
  { name: "settings", icon: IconSetting },
  { name: "sign out", icon: IconSignout },
];

const SidePanel = () => {
  return (
    <Box
      sx={{
        px: { xs: 2, sm: 3, md: 4, lg: 3, xl: 6, xxl: 8 }, // horizontal padding
        py: { xs: 2, sm: 3, md: 4, lg: 3, xl: 6, xxl: 8 }, // vertical padding
        width: "345px",
      }}
    >
      <DabangLogo />

      <Box
        sx={{
          mt: { xs: 3, sm: 4, md: 5, lg: 6, xl: 7, xxl: 8 },
          display: "flex",
          flexDirection: "column",
          rowGap: "12px",
        }}
      >
        {SidePanelData.map((item, index) => (
          <SidePanelItem
            key={index}
            icon={item.icon}
            text={item.name}
            index={index}
          />
        ))}
      </Box>

      <DabangPro />
    </Box>
  );
};

export default SidePanel;
