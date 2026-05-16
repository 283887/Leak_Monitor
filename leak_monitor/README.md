# LEAK MONITOR

## Struktura projektu - mniej więcej
Frontend
```text
frontend/
├── src/
│   ├── App/
│   │   └── components/
│   │       ├── ui/                  # Gotowe, reużywalne elementy interfejsu
│   │       │   ├── table.tsx        # Szablon tabeli (używany w logach i wyciekach)
│   │       │   ├── badge.tsx        # Małe etykiety (np. zielone "Success", czerwone "Failed")
│   │       │   ├── card.tsx         # Kontenery/kafelki na statystyki
│   │       │   └── alert.tsx        # Czerwone ramki informujące o błędach (np. 401, 404)
│   │       │
│   │       └── tabs/                # Główne podstrony panelu (Dashboardu)
│   │           ├── OverviewTab.tsx       # Widok główny (podsumowanie statystyk)
│   │           ├── EmailsTab.tsx         # Zarządzanie i monitorowanie adresów e-mail
│   │           ├── BreachesTab.tsx       # Przeglądanie globalnej bazy wycieków danych
│   │           └── LoginHistoryTab.tsx   # Twoja nowa tabela pokazująca historię logowań
│   │
│   ├── Dashboard.tsx                # Główny szkielet panelu (boczny pasek + przełącznik zakładek)
│   ├── Login.tsx                    # Formularz logowania (zbiera dane i zapisuje token JWT)
│   ├── Register.tsx                 # Formularz rejestracji nowych użytkowników
│   ├── App.tsx                      # Główny router sterujący tym, czy widzisz ekran logowania, czy panel
│   └── main.tsx                     # Punkt startowy Reacta, który uruchamia całą aplikację
│
├── package.json                     # Lista bibliotek frontendu (React, Axios, Lucide-React, Vite)
└── vite.config.ts                   # Konfiguracja narzędzia Vite (szybkie odświeżanie kodu)
```
Backend
```text
backend/
├── src/
│   ├── entities/                    # Modele bazodanowe (struktura tabel w PostgreSQL)
│   │   ├── user.entity.ts           # Definicja tabeli użytkowników (id, email, password_hash)
│   │   └── login-history.entity.ts  # Definicja tabeli logów (id, userId, ipAddress, success...)
│   │
│   ├── modules/                     # Podział aplikacji na niezależne moduły biznesowe
│   │   ├── auth/                    # Wszystko, co związane z bezpieczeństwem i kontami
│   │   │   ├── guards/
│   │   │   │   └── jwt-auth.guard.ts # "Strażnik" – blokuje dostęp do endpointów bez ważnego tokenu
│   │   │   ├── strategies/
│   │   │   │   └── jwt.strategy.ts  # Odszyfrowuje token JWT i sprawdza, czy klucz (secret) się zgadza
│   │   │   ├── auth.controller.ts   # Obsługuje adresy URL (endpointy) (np. POST /login, GET /login-history)
│   │   │   ├── auth.service.ts      # Surowa logika (hashowanie SHA-256, zapisywanie do bazy, generowanie JWT)
│   │   │   └── auth.module.ts       # Spina controller, service i tabele PostgreSQL w jeden moduł
│   │   │
│   │   ├── breaches/                # Moduł odpowiedzialny za bazę wycieków
│   │   └── incidents/               # Moduł powiadomień o incydentach bezpieczeństwa
│   │
│   ├── app.module.ts                # Główny moduł systemu (łączy AuthModule, BreachesModule i TypeORM)
│   └── main.ts                      # Punkt startowy backendu (odpala serwer na porcie 3000)
│
├── .env                             # Plik konfiguracyjny (hasła do bazy, adresy IP, klucz JWT_SECRET)
├── package.json                     # Lista zależności backendu (NestJS, TypeORM, Passport, Crypto)
└── tsconfig.json                    # Konfiguracja kompilatora TypeScript
```
## To Do
```text
-> Fix LoginHistory Tab
-> Unify JWT Token Authorization
-> Generate more semsible data for tests
-> Issues with dark/light mode
-> New mail verification issues
```
## Notes to self
```text
- 16.05.2026: Fixed authorization problems, fixed mockData usage in frontend modules, fixed refresh problems
```
