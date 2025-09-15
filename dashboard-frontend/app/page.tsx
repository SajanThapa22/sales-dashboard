import CustomerSatisfactionChart from "@/components/customer-satisfaction/CustomerSatisfactionChart";
import RevenueChart from "@/components/revenue/RevenueChart";
import SalesByCountryMap from "@/components/sales-by-country/SalesByCountryMap";
import TargetRealityChart from "@/components/target-reality/TargetRealityChart";
import TodaysSales from "@/components/todays-sales/TodaysSales";
import TopProductsTable from "@/components/top-products/TopProductsTable";
import VisitorInsightsChart from "@/components/visitor-insights/VisitorInsightsChart";
import { Box } from "@mui/material";

function Home() {
  return (
    <>
      <Box
        sx={{
          display: "flex",
          gap: { xs: "10px", sm: "14px", md: "18px", lg: "22px", xl: "30px" },
          flexDirection: { xs: "column", lg: "row" },
        }}
      >
        <Box sx={{ flex: 3 }}>
          <TodaysSales />
        </Box>
        <Box sx={{ flex: 2 }}>
          <VisitorInsightsChart />
        </Box>
      </Box>

      <Box
        sx={{
          display: "flex",
          gap: { xs: "10px", sm: "14px", md: "18px", lg: "22px", xl: "30px" },
          flexDirection: { xs: "column", lg: "row" },
          mt: "32px",
        }}
      >
        <Box sx={{ flex: 5 }}>
          <RevenueChart />
        </Box>
        <Box sx={{ flex: 4 }}>
          <CustomerSatisfactionChart />
        </Box>
        <Box sx={{ flex: 4 }}>
          <TargetRealityChart />
        </Box>
      </Box>

      <Box
        sx={{
          display: "flex",
          gap: { xs: "10px", sm: "14px", md: "18px", lg: "22px", xl: "30px" },
          flexDirection: { xs: "column", lg: "row" },
          mt: "32px",
        }}
      >
        <Box sx={{ flex: 5 }}>
          <TopProductsTable />
        </Box>
        <Box sx={{ flex: 4 }}>
          <SalesByCountryMap />
        </Box>
        <Box sx={{ flex: 4 }}></Box>
      </Box>
    </>
  );
}

export default Home;
