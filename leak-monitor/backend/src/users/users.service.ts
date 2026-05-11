import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import * as argon2 from 'argon2';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  // Tworzenie nowego użytkownika (Rejestracja)
  async create(email: string, pass: string): Promise<User> {
    const existing = await this.findOneByEmail(email);
    if (existing) throw new ConflictException('Użytkownik o tym mailu już istnieje');

    const password_hash = await argon2.hash(pass);
    const newUser = this.usersRepository.create({ email, password_hash });
    
    return this.usersRepository.save(newUser);
  }

  async findOneByEmail(email: string): Promise<User | undefined> {
    return this.usersRepository.findOne({ where: { email } });
  }

  async findOneById(id: string): Promise<User | undefined> {
    return this.usersRepository.findOne({ where: { id }, relations: ['monitored_emails'] });
  }
}
