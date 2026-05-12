import { MonitoredEmail } from './monitored-email.entity';
export declare class User {
    id: string;
    email: string;
    password_hash: string;
    created_at: Date;
    monitored_emails: MonitoredEmail[];
}
