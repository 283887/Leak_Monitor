import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './users.service';
import { User } from './entities/user.entity';
import { MonitoredEmail } from './entities/monitored-email.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, MonitoredEmail])],
  providers: [UsersService],
  exports: [UsersService], // Eksportujemy, żeby AuthService mógł z tego korzystać
})
export class UsersModule {}
