import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import { User } from '../../entities/user.entity';
export declare class AuthService {
    private userRepo;
    private jwtService;
    constructor(userRepo: Repository<User>, jwtService: JwtService);
    register(email: string, pass: string): Promise<User>;
    login(email: string, pass: string): Promise<{
        access_token: string;
    }>;
}
