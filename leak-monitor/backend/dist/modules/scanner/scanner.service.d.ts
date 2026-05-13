import { ElasticsearchService } from '@nestjs/elasticsearch';
import { Repository } from 'typeorm';
import { Incident } from '../../entities/incident.entity';
export declare class ScannerService {
    private readonly elasticsearchService;
    private incidentRepo;
    constructor(elasticsearchService: ElasticsearchService, incidentRepo: Repository<Incident>);
    scanEmail(email: string, userId: number): Promise<unknown[]>;
}
