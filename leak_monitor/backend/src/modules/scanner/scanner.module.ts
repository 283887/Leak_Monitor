// src/modules/scanner/scanner.module.ts
import { Module } from '@nestjs/common';
import { ElasticsearchModule } from '@nestjs/elasticsearch';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BullModule } from '@nestjs/bullmq';
import { ScannerService } from './scanner.service';
import { ScannerProcessor } from './scanner.processor';
import { Incident } from '../../entities/incident.entity';

@Module({
  imports: [
    // Połączenie z Twoim kontenerem Elasticsearch
    ElasticsearchModule.register({
      node: process.env.ELASTICSEARCH_NODE || 'http://localhost:9200',
    }),
    TypeOrmModule.forFeature([Incident]),
    BullModule.registerQueue({
      name: 'scanner_queue',
    }),
  ],
  providers: [ScannerService, ScannerProcessor],
  exports: [ScannerService],
})
export class ScannerModule {}
