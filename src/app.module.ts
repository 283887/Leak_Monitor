import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BullModule } from '@nestjs/bullmq';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ElasticsearchModule } from '@nestjs/elasticsearch';

// Moduły
import { AuthModule } from './modules/auth/auth.module';
import { EmailsModule } from './modules/emails/email.module';
import { ScannerModule } from './modules/scanner/scanner.module';
import { NotificationsModule } from './modules/notifications/notifications.module';
import { IncidentsModule } from './incidents/incidents.module'; // Upewnij się, że ta ścieżka istnieje

// Encje (dodaj te, które stworzyłaś dla swoich tabel)
import { User } from './entities/user.entity';
import { UserEmail } from './entities/user-email.entity'; // Zmienione z MonitoredEmail
import { LoginHistory } from './entities/login-history.entity'; // Nowa encja
import { Incident } from './entities/incident.entity';
import { EmailBreachMatch } from './entities/email-breach-match.entity'; // Nowa encja

@Module({
  imports: [
    // 1. Konfiguracja zmiennych środowiskowych (.env)
    ConfigModule.forRoot({ isGlobal: true }),

    // 2. Konfiguracja PostgreSQL (TypeORM)
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST', 'localhost'),
        port: configService.get<number>('DB_PORT', 5432),
        username: configService.get<string>('DB_USERNAME', 'postgres'),
        password: configService.get<string>('DB_PASSWORD', 'password'),
        database: configService.get<string>('DB_DATABASE', 'leak_monitor'),
        // Dodajemy wszystkie encje, aby NestJS widział Twoje tabele
        entities: [User, UserEmail, LoginHistory, Incident, EmailBreachMatch],
        // synchronize: false - ważne, gdy dane już są w bazie, żeby ich nie usunąć!
        synchronize: false, 
      }),
      inject: [ConfigService],
    }),

    // 3. Konfiguracja Elasticsearch (dla pliku breaches.json)
    ElasticsearchModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        node: configService.get<string>('ELASTICSEARCH_NODE', 'http://localhost:9200'),
      }),
      inject: [ConfigService],
    }),

    // 4. Konfiguracja Kolejek (Redis)
    BullModule.forRoot({
      connection: {
        host: 'localhost',
        port: 6379,
      },
    }),

    // 5. Rejestracja modułów funkcjonalnych
    AuthModule,
    EmailsModule,
    ScannerModule,
    IncidentsModule,
    NotificationsModule,
  ],
})
export class AppModule {}
