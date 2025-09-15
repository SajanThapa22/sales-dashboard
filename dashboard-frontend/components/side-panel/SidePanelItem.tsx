"use client";

import React from "react";
import { Box, Typography } from "@mui/material";

interface ItemProps {
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  text: string;
  index: number;
}

const SidePanelItem: React.FC<ItemProps> = ({ icon: Icon, text, index }) => {
  return (
    <Box
      display="flex"
      alignItems="center"
      gap="24px"
      borderRadius="16px"
      px="24px"
      py="16px"
      bgcolor={index === 0 ? "primary.main" : "background.paper"}
      color={index === 0 ? "#ffffff" : "#737791"}
    >
      <Icon />
      <Typography variant="body1" textTransform="capitalize">
        {text}
      </Typography>
    </Box>
  );
};

export default SidePanelItem;
