import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreateTargetReality1725631223900 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'target_realities',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            generationStrategy: 'uuid',
            default: 'uuid_generate_v4()',
          },
          { name: 'month', type: 'varchar' },
          { name: 'reality', type: 'int' },
          { name: 'target', type: 'int' },
        ],
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('target_realities');
  }
}
