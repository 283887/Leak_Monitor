import { Queue } from 'bullmq';
export declare class NotificationsService {
    private mailQueue;
    constructor(mailQueue: Queue);
    sendVerificationEmail(email: string, token: string): Promise<void>;
    sendLeakAlert(email: string, leakSource: string): Promise<void>;
}
