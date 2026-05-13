import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, CreateDateColumn } from 'typeorm';
import { User } from './user.entity';

@Entity('incidents')
export class Incident {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  email: string;

  @Column()
  source: string; // np. "Canva Leak"

  @Column({ type: 'text', nullable: true })
  leakedData: string; // Szczegóły wycieku

  @CreateDateColumn()
  createdAt: Date;

  @ManyToOne(() => User)
  user: User;
}
