import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Incident } from './entities/incident.entity';
import { User } from '../auth/entities/user.entity';

@Injectable()
export class IncidentsService {
  constructor(
    @InjectRepository(Incident)
    private readonly incidentRepository: Repository<Incident>,
  ) {}

  async create(createDto: any, user: User) {
    const incident = this.incidentRepository.create({
      ...createDto,
      user,
    });
    return await this.incidentRepository.save(incident);
  }

  async findAll(user: User) {
    return await this.incidentRepository.find({
      where: { user: { id: user.id } },
      order: { created_at: 'DESC' },
    });
  }

  async updateStatus(id: string, status: string) {
    const incident = await this.incidentRepository.findOne({ where: { id } });
    if (!incident) throw new NotFoundException('Incident not found');

    incident.status = status as any;
    if (status === 'rozwiązany') {
      incident.resolved_at = new Date();
    } else {
      incident.resolved_at = null;
    }

    return await this.incidentRepository.save(incident);
  }
}
