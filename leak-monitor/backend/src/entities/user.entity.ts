import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Incident } from './incident.entity'; // Są w tym samym folderze
import { Email } from '../emails/entities/email.entity'; // Zakładam, że tam masz maile
import { LoginLog } from './login-log.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  // DOPISZ TO:
  @OneToMany(() => Incident, (incident) => incident.user)
  incidents: Incident[];

  // Jeśli masz też logi logowania:
  @OneToMany(() => LoginLog, (log) => log.user)
  loginLogs: LoginLog[];
}
