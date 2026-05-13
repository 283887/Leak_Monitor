// src/entities/user.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { MonitoredEmail } from '../modules/emails/entities/monitored-email.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string; // Tu będzie hash z bcrypt

  @OneToMany(() => MonitoredEmail, (email) => email.user)
  monitoredEmails: MonitoredEmail[];
}
