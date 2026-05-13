import { WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { MailerService } from './mailer.service';
export declare class NotificationsProcessor extends WorkerHost {
    private readonly mailerService;
    constructor(mailerService: MailerService);
    process(job: Job<any>): Promise<any>;
}
