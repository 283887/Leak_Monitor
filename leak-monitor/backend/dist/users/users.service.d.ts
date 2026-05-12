import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
export declare class UsersService {
    private usersRepository;
    constructor(usersRepository: Repository<User>);
    create(email: string, pass: string): Promise<User>;
    findOneByEmail(email: string): Promise<User | undefined>;
    findOneById(id: string): Promise<User | undefined>;
}
