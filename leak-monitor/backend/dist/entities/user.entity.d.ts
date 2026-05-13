import { MonitoredEmail } from '../modules/emails/entities/monitored-email.entity';
export declare class User {
    id: number;
    email: string;
    password: string;
    monitoredEmails: MonitoredEmail[];
}
