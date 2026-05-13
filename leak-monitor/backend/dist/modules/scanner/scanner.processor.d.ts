import { WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { ScannerService } from './scanner.service';
export declare class ScannerProcessor extends WorkerHost {
    private readonly scannerService;
    constructor(scannerService: ScannerService);
    process(job: Job<any>): Promise<any>;
}
