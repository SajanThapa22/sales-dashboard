import { Controller, Get } from '@nestjs/common';
import { DashboardService } from './dashboard.service';

import { ApiTags, ApiOperation, ApiOkResponse } from '@nestjs/swagger';
import { CustomerSatisfactionDto } from './dto/customer-satisfaction.dto';
import { MetricDto } from './dto/metric.dto';
import { RevenueDto } from './dto/revenue.dto';
import { TargetRealityDto } from './dto/target-reality.dto';
import { TopProductDto } from './dto/top-product.dto';
import { VisitorInsightDto } from './dto/visitor-insight.dto';

@ApiTags('dashboard')
@Controller('api/dashboard')
export class DashboardController {
  constructor(private readonly service: DashboardService) {}

  @Get('metrics')
  @ApiOperation({ summary: 'Get metrics' })
  @ApiOkResponse({ type: [MetricDto] })
  getMetrics() {
    return this.service.getMetrics();
  }

  @Get('visitor-insights')
  @ApiOperation({ summary: 'Visitor insights (3 lines, Jan-Dec)' })
  @ApiOkResponse({ type: VisitorInsightDto })
  getVisitors() {
    return this.service.getVisitorInsights();
  }

  @Get('revenue')
  @ApiOperation({ summary: 'Revenue (bar chart online vs offline per week)' })
  @ApiOkResponse({ type: RevenueDto })
  getRevenue() {
    return this.service.getRevenue();
  }

  @Get('customer-satisfaction')
  @ApiOperation({ summary: 'Customer satisfaction (last month vs this month)' })
  @ApiOkResponse({ type: CustomerSatisfactionDto })
  getCustomerSatisfaction() {
    return this.service.getCustomerSatisfaction();
  }

  @Get('top-products')
  @ApiOperation({ summary: 'Top products with percentages' })
  @ApiOkResponse({ type: [TopProductDto] })
  getTopProducts() {
    return this.service.getTopProducts();
  }

  @Get('target-reality')
  @ApiOperation({ summary: 'Target vs Reality (bar pairs Jan-Jul)' })
  @ApiOkResponse({ type: TargetRealityDto })
  getTargetReality() {
    return this.service.getTargetReality();
  }
}
