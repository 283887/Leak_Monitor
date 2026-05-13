import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../../entities/user.entity';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
    private jwtService: JwtService,
  ) {}

  // Naprawiony Register - przyjmuje obiekt authDto
  async register(authDto: any) {
    const { email, password } = authDto;

    // Sprawdzamy czy użytkownik już istnieje
    const existingUser = await this.userRepo.findOne({ 
      where: { primary_email: email } 
    });
    
    if (existingUser) {
      throw new ConflictException('Użytkownik o takim adresie e-mail już istnieje');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Tworzymy użytkownika używając nazw pól z Twojej bazy (JSON)
    const user = this.userRepo.create({
      primary_email: email,
      password_hash: hashedPassword,
      isActive: true,
    });

    const savedUser = await this.userRepo.save(user);
    
    // Nie zwracamy hasła w odpowiedzi
    delete savedUser.password_hash;
    return savedUser;
  }

  // Naprawiony Login - przyjmuje obiekt authDto
  async login(authDto: any) {
    const { email, password } = authDto;

    const user = await this.userRepo.findOne({ 
      where: { primary_email: email } 
    });

    if (!user) {
      throw new UnauthorizedException('Niepoprawne dane logowania');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password_hash);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Niepoprawne dane logowania');
    }

    const payload = { email: user.primary_email, sub: user.id };
    
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.primary_email
      }
    };
  }

  // Dodana brakująca metoda zmiany hasła, której szukał kontroler
  async changePassword(userId: number, changePasswordDto: any) {
    const { currentPassword, newPassword } = changePasswordDto;
    
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) {
      throw new UnauthorizedException('Użytkownik nie istnieje');
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password_hash);
    if (!isMatch) {
      throw new UnauthorizedException('Obecne hasło jest niepoprawne');
    }

    user.password_hash = await bcrypt.hash(newPassword, 10);
    await this.userRepo.save(user);

    return { message: 'Hasło zostało pomyślnie zmienione' };
  }
}
