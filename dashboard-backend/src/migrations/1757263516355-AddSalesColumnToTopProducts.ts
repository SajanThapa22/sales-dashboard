import { MigrationInterface, QueryRunner } from "typeorm";

export class AddSalesColumnToTopProducts1757263516355 implements MigrationInterface {
    name = 'AddSalesColumnToTopProducts1757263516355'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "top_products" ADD "sales" integer NOT NULL DEFAULT '0'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "top_products" DROP COLUMN "sales"`);
    }

}
