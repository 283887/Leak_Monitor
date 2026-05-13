import { User } from '../../../entities/user.entity';
export declare class MonitoredEmail {
    id: number;
    email: string;
    isVerified: boolean;
    verificationToken: string;
    createdAt: Date;
    user: User;
}
