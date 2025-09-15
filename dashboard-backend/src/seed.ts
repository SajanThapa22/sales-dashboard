import { AppDataSource } from './data-source';
import { seedDatabase } from './seeds/dashboard.seed';

async function runSeed() {
  try {
    await AppDataSource.initialize();
    console.log('DataSource initialized');
    await seedDatabase(AppDataSource);
    console.log('Database seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
}

runSeed();
