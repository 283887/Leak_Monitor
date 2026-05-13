import { User } from './user.entity';
export declare class Incident {
    id: number;
    email: string;
    source: string;
    leakedData: string;
    createdAt: Date;
    user: User;
}
