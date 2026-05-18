import { Controller, Post, Body, UseGuards, Request, Get } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  async register(@Body() authDto: any) {
    // Przekazujemy cały obiekt, bo tak zbudowaliśmy serwis
    return this.authService.register(authDto);
  }

  @Post('login')
  async login(@Request() req, @Body() authDto: any) {
    // Bezpieczne wyciąganie adresu IP (w tym obsługa proxy, np. Nginx / Cloudflare)
    const ipAddress = 
      req.headers['x-forwarded-for'] || 
      req.ip || 
      req.connection?.remoteAddress || 
      '127.0.0.1';
      
    // Wyciąganie metadanych przeglądarki i systemu operacyjnego
    const userAgent = req.headers['user-agent'] || 'Unknown Browser';

    // Przekazujemy dane logowania oraz metadane sieciowe do serwisu
    return this.authService.login(authDto, ipAddress, userAgent);
  }

  @UseGuards(JwtAuthGuard)
  @Get('login-history')
  async getLoginHistory(@Request() req) {
    // req.user.id jest automatycznie ustawiane przez Passport/JwtStrategy po pomyślnej autoryzacji tokenu
    return this.authService.getLoginHistory(req.user.id);
  }

  @UseGuards(JwtAuthGuard)
  @Post('change-password')
  async changePassword(@Request() req, @Body() changePasswordDto: any) {
    // req.user.id jest ustawiane przez JwtStrategy po pomyślnej autoryzacji
    return this.authService.changePassword(req.user.id, changePasswordDto);
  }
}
