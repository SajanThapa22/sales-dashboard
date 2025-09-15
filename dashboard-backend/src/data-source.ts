// backend/src/data-source.ts
import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Metric } from './dashboard/entities/metric.entity';
import { Revenue } from './dashboard/entities/revenue.entity';
import { VisitorInsight } from './dashboard/entities/visitor-insight.entity';
import { CustomerSatisfaction } from './dashboard/entities/customer-satisfaction.entity';
import { TopProduct } from './dashboard/entities/top-product.entity';
import { TargetReality } from './dashboard/entities/target-reality.entity';
import { config } from 'dotenv';

config();

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: parseInt(process.env.DB_PORT!, 10) || 5432,
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME!,
  entities: [
    Metric,
    Revenue,
    VisitorInsight,
    CustomerSatisfaction,
    TopProduct,
    TargetReality,
  ],
  migrations: [__dirname + '/migrations/*.{ts,js}'],
  synchronize: false,
  logging: true,
});
