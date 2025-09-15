import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('customer_satisfactions')
export class CustomerSatisfaction {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  month: string;

  @Column('int')
  value: number;
}
