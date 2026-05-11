import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2'; // Najbezpieczniejszy wybór wg dokumentacji
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService
  ) {}

  // Walidacja użytkownika przy logowaniu
  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.usersService.findOneByEmail(email);
    
    if (user && await argon2.verify(user.password_hash, pass)) {
      const { password_hash, ...result } = user;
      return result;
    }
    return null;
  }

  // Generowanie tokena po poprawnym zalogowaniu
  async login(user: any) {
    const payload = { email: user.email, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
