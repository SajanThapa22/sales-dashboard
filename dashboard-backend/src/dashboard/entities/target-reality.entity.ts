import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('target_realities')
export class TargetReality {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  month: string;

  @Column('int')
  reality: number;

  @Column('int')
  target: number;
}
