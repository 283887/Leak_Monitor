import { Repository } from 'typeorm';
import { MonitoredEmail } from './entities/monitored-email.entity';
import { Queue } from 'bullmq';
export declare class EmailsService {
    private repo;
    private readonly mailQueue;
    constructor(repo: Repository<MonitoredEmail>, mailQueue: Queue);
    addEmail(userId: any, email: string): Promise<MonitoredEmail>;
    findAll(userId: any): Promise<MonitoredEmail[]>;
}
