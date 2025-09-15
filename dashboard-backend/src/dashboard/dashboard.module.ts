import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DashboardService } from './dashboard.service';
import { DashboardController } from './dashboard.controller';
import { Metric } from './entities/metric.entity';
import { VisitorInsight } from './entities/visitor-insight.entity';
import { Revenue } from './entities/revenue.entity';
import { CustomerSatisfaction } from './entities/customer-satisfaction.entity';
import { TargetReality } from './entities/target-reality.entity';
import { TopProduct } from './entities/top-product.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Metric,
      VisitorInsight,
      Revenue,
      CustomerSatisfaction,
      TargetReality,
      TopProduct,
    ]),
  ],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}
