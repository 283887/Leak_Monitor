import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { User } from './user.entity';

@Entity('monitored_emails')
export class MonitoredEmail {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  email_address: string;

  @Column({ default: false })
  is_verified: boolean;

  @ManyToOne(() => User, (user) => user.monitored_emails)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column()
  user_id: string;
}
