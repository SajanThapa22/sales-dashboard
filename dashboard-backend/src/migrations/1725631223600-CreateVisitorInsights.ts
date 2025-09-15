import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreateVisitorInsights1725631223600 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'visitor_insights',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            generationStrategy: 'uuid',
            default: 'uuid_generate_v4()',
          },
          { name: 'month', type: 'varchar' },
          { name: 'loyal', type: 'int' },
          { name: 'new', type: 'int' },
          { name: 'unique', type: 'int' },
        ],
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('visitor_insights');
  }
}
