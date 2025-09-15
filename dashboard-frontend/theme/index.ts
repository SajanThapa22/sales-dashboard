import { createTheme } from "@mui/material/styles";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

declare module "@mui/material/styles" {
  interface BreakpointOverrides {
    xs: true;
    sm: true;
    md: true;
    lg: true;
    xl: true;
    xxl: true; // Add custom 2xl breakpoint
  }
}

const theme = createTheme({
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
      xxl: 1920, // custom breakpoint
    },
  },
  palette: {
    // Background
    background: {
      default: "#ffffff", // --background
      paper: "#ffffff",
    },
    // Text Colors
    text: {
      primary: "#171717", // --foreground
      secondary: "#737791", // --text-light
    },
    // Brand / Foundation Colors
    primary: {
      main: "#5d5fef", // --foundation-purple
      light: "#bf83ff", // metricsPurple
      dark: "#151d48", // textPrimaryDark
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#fa5a7d", // --metrics-pink
      light: "#a700ff", // chartViolet
      dark: "#0f3659", // textDarker
      contrastText: "#ffffff",
    },
    success: {
      main: "#3cd856",
      dark: "#4ab58e", // chartDarkGreen
      light: "#00e096", // chartGreen
    },
    warning: {
      main: "#ff947a", // --metrics-orange
      light: "#ffcf00", // chartYellow
    },
    info: {
      main: "#0095ff", // --chart-blue
    },
    error: {
      main: "#ef4444",
    },
  },
  typography: {
    fontFamily: poppins.style.fontFamily,
    h1: { fontWeight: 600, fontSize: ".5rem", color: "#05004e" },
    h2: { fontWeight: 600, fontSize: "1.5rem", color: "#151d48" },
    body1: { fontSize: "1rem", lineHeight: 1.6, color: "#171717" },
  },
  shape: {
    borderRadius: 12,
  },
});

export default theme;
