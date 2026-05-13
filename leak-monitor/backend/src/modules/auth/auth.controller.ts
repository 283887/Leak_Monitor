import { Controller, Post, Body, UseGuards, Request } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './guards/jwt-auth.guard'; // Upewnij się, że ścieżka do Guarda jest poprawna

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  async register(@Body() authDto: any) {
    // Przekazujemy cały obiekt, bo tak zbudowaliśmy serwis
    return this.authService.register(authDto);
  }

  @Post('login')
  async login(@Body() authDto: any) {
    return this.authService.login(authDto);
  }

  @UseGuards(JwtAuthGuard)
  @Post('change-password')
  async changePassword(@Request() req, @Body() changePasswordDto: any) {
    // req.user.id jest ustawiane przez JwtStrategy po pomyślnej autoryzacji
    return this.authService.changePassword(req.user.id, changePasswordDto);
  }
}
