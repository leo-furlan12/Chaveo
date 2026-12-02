import { MigrationInterface, QueryRunner } from 'typeorm';

export class AdicionarCamposContrato1795732406232 implements MigrationInterface {
    name = 'AdicionarCamposContrato1795732406232';

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE "contratos" ADD COLUMN IF NOT EXISTS "data_emissao_pdf" TIMESTAMP`,
        );
        await queryRunner.query(
            `ALTER TABLE "contratos" ADD COLUMN IF NOT EXISTS "interesse_renovacao" character varying(20)`,
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE "contratos" DROP COLUMN IF EXISTS "interesse_renovacao"`,
        );
        await queryRunner.query(
            `ALTER TABLE "contratos" DROP COLUMN IF EXISTS "data_emissao_pdf"`,
        );
    }
}