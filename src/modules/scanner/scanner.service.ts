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

  async scanEmail(email: string, userId: number) {
    // 1. Szukamy w Elasticsearch (breaches.json)
    const { hits } = await this.elasticsearchService.search({
      index: 'leaks_index', 
      query: {
        match: { email: email }
      },
    });

    const results = hits.hits;

    // 2. Jeśli coś znaleźliśmy, tworzymy raporty incydentów w Postgres
    if (results.length > 0) {
      for (const hit of results) {
        const leakData: any = hit._source;
        
        const incident = this.incidentRepo.create({
          userId: userId,
          title: `Wykryto wyciek: ${leakData.name || 'Nieznane źródło'}`,
          description: `Znaleziono wyciek dla adresu ${email}. Źródło: ${leakData.source || 'Brak danych'}. Wyciekły dane: ${leakData.breach_data || 'nieokreślone'}.`,
          status: 'open',
          // createdAt wstawi się samo automatycznie (zgodnie z encją)
        });
        
        await this.incidentRepo.save(incident);
      }
    }

    return results.map(h => h._source);
  }
}
