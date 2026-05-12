import { LeaksService } from './leaks.service';
export declare class LeaksController {
    private readonly leaksService;
    constructor(leaksService: LeaksService);
    checkMyEmail(email: string): Promise<{
        email: string;
        found: boolean;
        count: number;
        details: unknown[];
    }>;
}
