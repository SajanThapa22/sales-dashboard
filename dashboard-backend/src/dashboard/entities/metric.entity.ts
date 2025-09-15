import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('metrics')
export class Metric {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column('decimal')
  value: number;

  @Column()
  unit: string;

  @Column('decimal')
  change: number;
}
