export declare class MailerService {
    private transporter;
    constructor();
    sendLeakAlert(to: string, emailAccount: string, source: string): Promise<void>;
}
