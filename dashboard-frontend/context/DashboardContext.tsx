"use client";

import { createContext, useContext, ReactNode } from "react";
import { useMetrics } from "@/hooks/useMetrics";
import { useRevenue } from "@/hooks/useRevenue";
import { useCustomerSatisfaction } from "@/hooks/useCustomerSatisfaction";
import { useVisitorInsights } from "@/hooks/useVisitorInsights";
import { useTopProducts } from "@/hooks/useTopProducts";
import { useTargetReality } from "@/hooks/useTargetReality";
import {
  CustomerSatisfaction,
  Metric,
  Revenue,
  TargetReality,
  TopProduct,
  VisitorInsights,
} from "@/lib/types";

interface DashboardContextProps {
  metrics: Metric[];
  revenue: Revenue;
  customerSatisfaction: CustomerSatisfaction[];
  visitorInsights: VisitorInsights;
  topProducts: TopProduct[];
  targetReality: TargetReality;
  loading: boolean;
  error: string | null;
}

const DashboardContext = createContext<DashboardContextProps | undefined>(
  undefined
);

export const DashboardProvider = ({ children }: { children: ReactNode }) => {
  const {
    metrics,
    loading: metricsLoading,
    error: metricsError,
  } = useMetrics();

  const {
    revenue,
    loading: revenueLoading,
    error: revenueError,
  } = useRevenue();

  const {
    customerSatisfaction,
    loading: csLoading,
    error: csError,
  } = useCustomerSatisfaction();

  const {
    visitorInsights,
    loading: viLoading,
    error: viError,
  } = useVisitorInsights();

  const { topProducts, loading: tpLoading, error: tpError } = useTopProducts();

  const {
    targetReality,
    loading: trLoading,
    error: trError,
  } = useTargetReality();

  const loading =
    metricsLoading ||
    revenueLoading ||
    csLoading ||
    viLoading ||
    tpLoading ||
    trLoading;

  const error =
    metricsError ||
    revenueError ||
    csError ||
    viError ||
    tpError ||
    trError ||
    null;

  return (
    <DashboardContext.Provider
      value={{
        metrics,
        revenue,
        customerSatisfaction,
        visitorInsights,
        topProducts,
        targetReality,
        loading,
        error,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error("useDashboard must be used inside DashboardProvider");
  }
  return context;
};
