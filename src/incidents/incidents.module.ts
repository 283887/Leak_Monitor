import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IncidentsService } from './incidents.service';
import { IncidentsController } from './incidents.controller';
import { Incident } from '../entities/incident.entity'; // Ścieżka do Twojego folderu entities

@Module({
  imports: [TypeOrmModule.forFeature([Incident])], // Rejestrujemy encję
  controllers: [IncidentsController],
  providers: [IncidentsService],
  exports: [IncidentsService],
})
export class IncidentsModule {}
