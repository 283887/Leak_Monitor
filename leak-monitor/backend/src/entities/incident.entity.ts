import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne } from 'typeorm';
import { User } from '../../auth/entities/user.entity'; // Upewnij się, że ścieżka do User jest poprawna

@Entity()
export class Incident {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column('text')
  description: string;

  @Column({
    type: 'enum',
    enum: ['otwarty', 'w trakcie', 'rozwiązany'],
    default: 'otwarty',
  })
  status: 'otwarty' | 'w trakcie' | 'rozwiązany';

  @CreateDateColumn()
  created_at: Date;

  @Column({ nullable: true })
  resolved_at: Date;

  @ManyToOne(() => User, (user) => user.incidents)
  user: User;
}
