import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { LeaksService } from './leaks.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('leaks')
export class LeaksController {
  constructor(private readonly leaksService: LeaksService) {}

  @UseGuards(JwtAuthGuard) // Tylko zalogowani użytkownicy mogą skanować
  @Get('check')
  async checkMyEmail(@Query('email') email: string) {
    const breaches = await this.leaksService.findBreachesByEmail(email);
    
    return {
      email,
      found: breaches.length > 0,
      count: breaches.length,
      details: breaches,
    };
  }
}
