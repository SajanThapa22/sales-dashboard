"use client";

import {
  Box,
  Typography,
  IconButton,
  InputBase,
  Select,
  MenuItem,
  Avatar,
  Badge,
  FormControl,
} from "@mui/material";
import { styled, alpha } from "@mui/material/styles";
import { IconChevronDown, IconNotification, IconSearch } from "@/assets/icons";
import { imageUser } from "@/assets/images";

// Search box styled
const Search = styled("form")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  padding: "6px 12px",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.primary.light, 0.1),
  [theme.breakpoints.up("md")]: {
    padding: "10px 20px",
  },
}));

export default function NavbarBig() {
  return (
    <Box
      component="section"
      sx={{
        display: "flex",
        justifyContent: "space-between",
        gap: "10px",
        alignItems: "center",
        pb: { xs: 2, md: 4 },
        px: { xs: 2, sm: 2, md: 3, lg: 5, xl: 6, xxl: 10 },
        py: { xs: 1, md: 2, lg: 3, xl: 4, xxl: 5 },
      }}
    >
      {/* Logo / Dashboard */}
      <Typography
        variant="h6"
        component="a"
        href="/"
        sx={{
          fontWeight: 600,
          fontSize: {
            xs: "16px",
            sm: "18px",
            md: "22px",
            lg: "26px",
            xl: "30px",
            xxl: "36px",
          },
          cursor: "pointer",
          color: "text.primary",
        }}
      >
        Dashboard
      </Typography>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          gap: "42px",
          alignItems: "center",
        }}
      >
        {/* Search */}
        <Search
          sx={{
            bgcolor: "#F9FAFB",
            maxWidth: { md: "300px", lg: "300px", xl: "350px", xxl: "500px" },
          }}
        >
          <IconButton type="submit" sx={{ px: "8px", py: 0 }}>
            <IconSearch
              style={{
                color: "#5d5fef",
                width: "20px",
                height: "20px",
              }}
            />
          </IconButton>
          <InputBase
            placeholder="Search here"
            inputProps={{ "aria-label": "search" }}
            sx={{
              ml: 1,
              flex: 1,
              fontSize: { xs: "12px", sm: "14px", md: "16px", xxl: "18px" },
            }}
          />
        </Search>

        {/* Language Select */}
        <FormControl
          variant="standard"
          sx={{ minWidth: { xs: 60, sm: 80, xxl: 100 } }}
        >
          <Select
            defaultValue="eng"
            sx={{
              fontSize: { xs: "12px", sm: "14px", md: "16px", xxl: "18px" },
              border: "none",
            }}
          >
            <MenuItem value="eng">Eng (US)</MenuItem>
          </Select>
        </FormControl>

        {/* Notification + User */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 1.5, sm: 2, md: 3, xxl: 4 },
          }}
        >
          {/* Notification */}
          <Badge
            overlap="circular"
            color="error"
            variant="dot"
            anchorOrigin={{ vertical: "top", horizontal: "right" }}
          >
            <Box
              sx={{
                bgcolor: "#FFFAF1",
                p: { xs: 1, md: 1.5 },
                borderRadius: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <IconNotification
                style={{
                  color: "#FFA412",
                  width: { xs: "16px", md: "20px", xxl: "24px" },
                  height: { xs: "16px", md: "20px", xxl: "24px" },
                }}
              />
            </Box>
          </Badge>

          {/* User dropdown */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: { xs: 1, sm: 1.5, md: 2, xxl: 3 },
            }}
          >
            <Avatar
              alt="user"
              src={imageUser.src}
              sx={{
                width: { xs: 20, sm: 22, md: 44, xl: 54, xxl: 64 },
                height: { xs: 20, sm: 22, md: 44, xl: 54, xxl: 64 },
                borderRadius: { xs: 1.5, md: 2 },
              }}
            />
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
              }}
            >
              <Typography
                variant="subtitle2"
                sx={{
                  color: "primary.dark",
                  fontSize: { xs: "12px", sm: "14px", md: "16px", xxl: "20px" },
                }}
              >
                Musfiq
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "text.secondary",
                  fontSize: { xs: "10px", sm: "12px", md: "14px", xxl: "18px" },
                }}
              >
                Admin
              </Typography>
            </Box>
            <IconChevronDown />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
