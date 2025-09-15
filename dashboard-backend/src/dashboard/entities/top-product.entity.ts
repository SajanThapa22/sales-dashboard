import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('top_products')
export class TopProduct {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column('decimal')
  percentage: number;

  @Column({ type: 'int', default: 0 })
  sales: number;
}
