import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';

async function bootstrap() {
  // Tworzymy instancję aplikacji na podstawie głównego modułu
  const app = await NestFactory.create(AppModule);

  // 1. Prefiks API - wszystkie endpointy będą zaczynać się od /api (np. localhost:3000/api/leaks)
  app.setGlobalPrefix('api');

  // 2. Globalne Filtry i Interceptory (z katalogu /common)
  app.useGlobalFilters(new HttpExceptionFilter());
  app.useGlobalInterceptors(new LoggingInterceptor());

  // 3. Globalna Walidacja - automatycznie sprawdza dane przychodzące (DTO)
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,     // Usuwa z żądania pola, których nie ma w DTO
      transform: true,     // Automatycznie zamienia typy (np. string na number)
      forbidNonWhitelisted: true,
    }),
  );

  // 4. Konfiguracja CORS - kluczowa, aby React (port 5173) mógł rozmawiać z API (port 3000)
  app.enableCors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true, // Pozwala na przesyłanie ciasteczek i nagłówków Authorization
  });

  // 5. Uruchomienie serwera
  const port = process.env.PORT || 3000;
  await app.listen(port);
  
  console.log(`\n🚀 Leak Monitor Backend is running!`);
  console.log(`🔗 API URL: http://localhost:${port}/api`);
  console.log(`📡 CORS allowed for: ${process.env.FRONTEND_URL || 'http://localhost:5173'}\n`);
}

bootstrap();
