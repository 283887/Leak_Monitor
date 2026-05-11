import { Injectable } from '@nestjs/common';
import { ElasticsearchService } from '@nestjs/elasticsearch';
import * as crypto from 'crypto';

@Injectable()
export class LeaksService {
  constructor(private readonly elasticsearchService: ElasticsearchService) {}

  // Funkcja pomocnicza do tworzenia hasha SHA-256 z e-maila
  private hashEmail(email: string): string {
    return crypto.createHash('sha256').update(email.toLowerCase().trim()).digest('hex');
  }

  // Główna funkcja szukająca wycieków
  async findBreachesByEmail(email: string) {
    const emailHash = this.hashEmail(email);

    try {
      const result = await this.elasticsearchService.search({
        index: 'breaches', // Nazwa indeksu w Elasticsearch
        query: {
          match: { email_hash: emailHash },
        },
      });

      // Mapujemy wyniki z formatu ES na prostą tablicę obiektów
      return result.hits.hits.map((hit) => hit._source);
    } catch (error) {
      console.error('Błąd podczas przeszukiwania Elasticsearch:', error);
      return [];
    }
  }
}
