// src/modules/emails/emails.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BullModule } from '@nestjs/bullmq';
import { EmailsController } from './emails.controller';
import { EmailsService } from './emails.service';
import { MonitoredEmail } from './entities/monitored-email.entity';
import { NotificationsModule } from '../notifications/notifications.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([MonitoredEmail]),
    // Rejestrujemy kolejkę, aby móc dodawać zadania (np. weryfikację)
    BullModule.registerQueue({
      name: 'notifications_queue',
    }),
    NotificationsModule, // Importujemy, by mieć dostęp do MailerService
  ],
  controllers: [EmailsController],
  providers: [EmailsService],
})
export class EmailsModule {}
