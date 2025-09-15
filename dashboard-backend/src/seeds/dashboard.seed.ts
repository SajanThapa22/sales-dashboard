// src/seeds/dashboard.seed.ts
import { DataSource } from 'typeorm';
import { Metric } from '../dashboard/entities/metric.entity';
import { VisitorInsight } from '../dashboard/entities/visitor-insight.entity';
import { Revenue } from '../dashboard/entities/revenue.entity';
import { CustomerSatisfaction } from '../dashboard/entities/customer-satisfaction.entity';
import { TargetReality } from '../dashboard/entities/target-reality.entity';
import { TopProduct } from '../dashboard/entities/top-product.entity';

export async function seedDatabase(dataSource: DataSource) {
  // Metrics
  const metricRepo = dataSource.getRepository(Metric);
  await metricRepo.save([
    { title: 'Total Sales', value: 1000, unit: '$', change: 8 },
    { title: 'Total Orders', value: 300, unit: '', change: 5 },
    { title: 'Products Sold', value: 5, unit: '', change: 1.2 },
    { title: 'New Customers', value: 8, unit: '', change: 0.5 },
  ]);

  // Revenue
  const revenueRepo = dataSource.getRepository(Revenue);
  await revenueRepo.save([
    { day: 'Monday', online: 12000, offline: 5000 },
    { day: 'Tuesday', online: 15000, offline: 7000 },
    { day: 'Wednesday', online: 18000, offline: 6000 },
    { day: 'Thursday', online: 10000, offline: 4000 },
    { day: 'Friday', online: 22000, offline: 8000 },
    { day: 'Saturday', online: 14000, offline: 5000 },
    { day: 'Sunday', online: 16000, offline: 7000 },
  ]);

  // Visitor Insights
  const visitorRepo = dataSource.getRepository(VisitorInsight);
  await visitorRepo.save([
    { month: 'Jan', loyal: 330, new: 260, unique: 270 },
    { month: 'Feb', loyal: 310, new: 250, unique: 360 },
    { month: 'Mar', loyal: 270, new: 230, unique: 310 },
    { month: 'Apr', loyal: 180, new: 120, unique: 240 },
    { month: 'May', loyal: 250, new: 260, unique: 220 },
    { month: 'Jun', loyal: 240, new: 320, unique: 230 },
    { month: 'Jul', loyal: 270, new: 150, unique: 240 },
    { month: 'Aug', loyal: 290, new: 170, unique: 270 },
    { month: 'Sep', loyal: 250, new: 180, unique: 290 },
    { month: 'Oct', loyal: 205, new: 200, unique: 220 },
    { month: 'Nov', loyal: 150, new: 170, unique: 240 },
    { month: 'Dec', loyal: 130, new: 160, unique: 250 },
  ]);

  // Customer Satisfaction
  const satisfactionRepo = dataSource.getRepository(CustomerSatisfaction);
  await satisfactionRepo.save([
    { month: 'Last Month', value: 3004 },
    { month: 'This Month', value: 4504 },
  ]);

  // Top Products
  const topProductRepo = dataSource.getRepository(TopProduct);
  await topProductRepo.save([
    { name: 'Home decor range', percentage: 45, sales: 42 },
    { name: "Disney princess pink bag 18'", percentage: 29, sales: 28 },
    { name: 'Bathroom essentials', percentage: 18, sales: 15 },
    { name: 'Apple Smartwathes', percentage: 18, sales: 35 },
  ]);

  // Target Reality
  const targetRepo = dataSource.getRepository(TargetReality);
  await targetRepo.save([
    { month: 'Jan', reality: 80, target: 100 },
    { month: 'Feb', reality: 90, target: 120 },
    { month: 'Mar', reality: 100, target: 110 },
    { month: 'Apr', reality: 120, target: 130 },
    { month: 'May', reality: 130, target: 150 },
    { month: 'Jun', reality: 140, target: 160 },
    { month: 'Jul', reality: 150, target: 170 },
  ]);
}
