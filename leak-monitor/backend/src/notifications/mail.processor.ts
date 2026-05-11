import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Injectable } from '@nestjs/common';

@Processor('mail-queue')
@Injectable()
export class MailProcessor extends WorkerHost {
  async process(job: Job<any, any, string>): Promise<any> {
    const { email, subject } = job.data;

    switch (job.name) {
      case 'send-welcome':
        console.log(`Wysyłanie maila powitalnego do: ${email}`);
        // Tutaj logika Amazon SES (AWS SDK)
        break;
      case 'send-alert':
        console.log(`Wysyłanie alertu o wycieku do: ${email}`);
        break;
    }

    return {};
  }
}
