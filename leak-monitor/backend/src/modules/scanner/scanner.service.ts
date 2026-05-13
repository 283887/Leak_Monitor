// src/modules/scanner/scanner.service.ts
import { Injectable } from '@nestjs/common';
import { ElasticsearchService } from '@nestjs/elasticsearch';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Incident } from '../../entities/incident.entity';

@Injectable()
export class ScannerService {
  constructor(
    private readonly elasticsearchService: ElasticsearchService,
    @InjectRepository(Incident)
    private incidentRepo: Repository<Incident>,
  ) {}

  // Główna funkcja szukająca wycieków dla konkretnego maila
  async scanEmail(email: string, userId: number) {
    const { hits } = await this.elasticsearchService.search({
      index: 'leaks_index', // Nazwa indeksu z Twojego pliku JSONL
      query: {
        match: { email: email }
      },
    });

    const results = hits.hits;

    if (results.length > 0) {
      for (const hit of results) {
        const leakData: any = hit._source;
        
        // Zapisujemy incydent w Postgresie, jeśli znaleźliśmy wyciek
        const incident = this.incidentRepo.create({
          email: email,
          source: leakData.source || 'Unknown Breach',
          leakedData: JSON.stringify(leakData),
          user: { id: userId } as any
        });
        
        await this.incidentRepo.save(incident);
      }
    }

    return results.map(h => h._source);
  }
}
