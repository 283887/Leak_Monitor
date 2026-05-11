import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';

@Injectable()
export class NotificationsService {
  constructor(@InjectQueue('mail-queue') private mailQueue: Queue) {}

  // Dodaje zadanie wysyłki maila weryfikacyjnego do kolejki
  async sendVerificationEmail(email: string, token: string) {
    await this.mailQueue.add('send-welcome', {
      email,
      token,
      subject: 'Weryfikacja konta w Leak Monitor',
    });
  }

  // Dodaje zadanie alertu o nowym wycieku
  async sendLeakAlert(email: string, leakSource: string) {
    await this.mailQueue.add('send-alert', {
      email,
      leakSource,
      subject: '🚨 Uwykryto nowy wyciek Twoich danych!',
    });
  }
}
