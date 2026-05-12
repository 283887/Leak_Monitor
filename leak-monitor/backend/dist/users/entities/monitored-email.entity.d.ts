import { User } from './user.entity';
export declare class MonitoredEmail {
    id: string;
    email_address: string;
    is_verified: boolean;
    user: User;
    user_id: string;
}
