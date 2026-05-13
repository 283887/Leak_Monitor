import { EmailsService } from './emails.service';
export declare class EmailsController {
    private readonly emailsService;
    constructor(emailsService: EmailsService);
    add(req: any, email: string): Promise<import("./entities/monitored-email.entity").MonitoredEmail>;
    list(req: any): Promise<import("./entities/monitored-email.entity").MonitoredEmail[]>;
}
