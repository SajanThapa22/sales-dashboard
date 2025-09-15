import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('visitor_insights')
export class VisitorInsight {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  month: string;

  @Column('int')
  loyal: number;

  @Column('int')
  new: number;

  @Column('int')
  unique: number;
}
