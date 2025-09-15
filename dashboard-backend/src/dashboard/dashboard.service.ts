import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Metric } from './entities/metric.entity';
import { VisitorInsight } from './entities/visitor-insight.entity';
import { Revenue } from './entities/revenue.entity';
import { CustomerSatisfaction } from './entities/customer-satisfaction.entity';
import { TopProduct } from './entities/top-product.entity';
import { TargetReality } from './entities/target-reality.entity';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(Metric)
    private readonly metricRepo: Repository<Metric>,
    @InjectRepository(VisitorInsight)
    private readonly visitorRepo: Repository<VisitorInsight>,
    @InjectRepository(Revenue)
    private readonly revenueRepo: Repository<Revenue>,
    @InjectRepository(CustomerSatisfaction)
    private readonly satisfactionRepo: Repository<CustomerSatisfaction>,
    @InjectRepository(TopProduct)
    private readonly topProductRepo: Repository<TopProduct>,
    @InjectRepository(TargetReality)
    private readonly targetRepo: Repository<TargetReality>,
  ) {}

  async getMetrics() {
    return this.metricRepo.find();
  }

  async getVisitorInsights() {
    const months = await this.visitorRepo.find({ order: { month: 'ASC' } });
    return {
      months: months.map((m) => m.month),
      series: {
        loyal: months.map((m) => m.loyal),
        newCustomers: months.map((m) => m.new),
        unique: months.map((m) => m.unique),
      },
    };
  }

  async getRevenue() {
    const days = await this.revenueRepo.find({ order: { day: 'ASC' } });
    return {
      days: days.map((d) => d.day),
      online: days.map((d) => d.online),
      offline: days.map((d) => d.offline),
      yTicks: [0, 5000, 10000, 15000, 20000], // optional, keep static
    };
  }

  async getCustomerSatisfaction() {
    const data = await this.satisfactionRepo.find({ order: { month: 'ASC' } });
    return {
      lastMonth: data.find((d) => d.month === 'Last Month')?.value || 0,
      thisMonth: data.find((d) => d.month === 'This Month')?.value || 0,
    };
  }

  async getTopProducts() {
    return this.topProductRepo.find({ order: { percentage: 'DESC' } });
  }

  async getTargetReality() {
    const data = await this.targetRepo.find({ order: { month: 'ASC' } });
    return {
      months: data.map((d) => d.month),
      reality: data.map((d) => d.reality),
      target: data.map((d) => d.target),
    };
  }
}
