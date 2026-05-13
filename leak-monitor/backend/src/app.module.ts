import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BullModule } from '@nestjs/bullmq';
import { ConfigModule } from '@nestjs/config';

// Importy Twoich modułów
import { AuthModule } from './modules/auth/auth.module';
import { EmailsModule } from './modules/emails/email.module';
import { ScannerModule } from './modules/scanner/scanner.module';
import { NotificationsModule } from './modules/notifications/notifications.module';

// Importy Encji
import { User } from './entities/user.entity';
import { MonitoredEmail } from './modules/emails/entities/monitored-email.entity';
import { Incident } from './entities/incident.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    // Konfiguracja Bazy Danych
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT) || 5432,
      username: process.env.DB_USERNAME || 'user',
      password: process.env.DB_PASSWORD || 'password',
      database: process.env.DB_NAME || 'leak_monitor',
      entities: [User, MonitoredEmail, Incident],
      synchronize: true, // Automatycznie tworzy tabele - tylko na dev!
    }),
    // Konfiguracja Kolejek (Redis)
    BullModule.forRoot({
      connection: {
        host: 'localhost',
        port: 6379,
      },
    }),
    // Rejestracja modułów
    AuthModule,
    EmailsModule,
    ScannerModule,
    IncidentsModule,
    NotificationsModule,
  ],
})
export class AppModule {}
