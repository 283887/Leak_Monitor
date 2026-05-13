// src/modules/emails/emails.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MonitoredEmail } from './entities/monitored-email.entity';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';

@Injectable()
export class EmailsService {
  constructor(
    @InjectRepository(MonitoredEmail)
    private repo: Repository<MonitoredEmail>,
    @InjectQueue('notifications_queue') private readonly mailQueue: Queue,
  ) {}

  async addEmail(userId: any, email: string) {
    const newEmail = this.repo.create({ email, user: userId });
    await this.repo.save(newEmail);

    // Dodajemy zadanie weryfikacji do kolejki (to obsłuży moduł Notifications)
    await this.mailQueue.add('notifications_queue', {
      type: 'VERIFICATION_LINK',
      data: { to: email, link: `http://localhost:3000/emails/verify?token=XYZ` }
    });

    return newEmail;
  }

  async findAll(userId: any) {
    return this.repo.find({ where: { user: { id: userId } } });
  }
}
