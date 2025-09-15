import axios from "axios";

const api = axios.create({
  baseURL:
    process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
    "http://localhost:8000",
  timeout: 10000,
});

export async function getMetrics() {
  const { data } = await api.get("/api/dashboard/metrics");
  return data;
}
export async function getVisitorInsights() {
  const { data } = await api.get("/api/dashboard/visitor-insights");
  return data;
}
export async function getRevenue() {
  const { data } = await api.get("/api/dashboard/revenue");
  return data;
}
export async function getCustomerSatisfaction() {
  const { data } = await api.get("/api/dashboard/customer-satisfaction");
  return data;
}
export async function getTopProducts() {
  const { data } = await api.get("/api/dashboard/top-products");
  return data;
}
export async function getTargetReality() {
  const { data } = await api.get("/api/dashboard/target-reality");
  return data;
}
