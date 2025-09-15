import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('revenues')
export class Revenue {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  day: string;

  @Column('int')
  online: number;

  @Column('int')
  offline: number;
}
