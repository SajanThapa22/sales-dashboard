export type Metric = {
  id: string;
  title: string;
  value: string;
  unit: string;
  change: string;
};

export type VisitorInsights = {
  months: string[];
  series: { loyal: number[]; newCustomers: number[]; unique: number[] };
};

export type Revenue = {
  days: string[];
  online: number[];
  offline: number[];
  yTicks: number[];
};

export type CustomerSatisfaction = {
  labels?: string[];
  lastMonth: number[] | number;
  thisMonth: number[] | number;
  lastTotal?: number;
  thisTotal?: number;
};

export type TargetReality = {
  months: string[];
  reality: number[];
  target: number[];
};

export type TopProduct = {
  id: string;
  name: string;
  percentage: number;
  sales: number;
};
