// src/modules/emails/emails.controller.ts
import { Controller, Post, Get, Body, UseGuards, Request } from '@nestjs/common';
import { EmailsService } from './emails.service';
import { JwtAuthGuard } from '../auth/strategy/jwt-auth.guard';

@Controller('emails')
export class EmailsController {
  constructor(private readonly emailsService: EmailsService) {}

  @UseGuards(JwtAuthGuard)
  @Post('add')
  async add(@Request() req, @Body('email') email: string) {
    return this.emailsService.addEmail(req.user.id, email);
  }

  @UseGuards(JwtAuthGuard)
  @Get('list')
  async list(@Request() req) {
    return this.emailsService.findAll(req.user.id);
  }
}
