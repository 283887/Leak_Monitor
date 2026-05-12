import { ElasticsearchService } from '@nestjs/elasticsearch';
export declare class LeaksService {
    private readonly elasticsearchService;
    constructor(elasticsearchService: ElasticsearchService);
    private hashEmail;
    findBreachesByEmail(email: string): Promise<unknown[]>;
}
