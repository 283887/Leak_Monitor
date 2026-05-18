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
├── src/                                     # Główny folder z kodem źródłowym aplikacji
│   ├── entities/                            # GLOBALNE MODELE BAZODANOWE (PostgreSQL + TypeORM)
│   │   ├── email-breach-match.entity.ts     #   -> Łączy zidentyfikowany wyciek z konkretnym mailem
│   │   ├── incident.entity.ts               #   -> Przechowuje wpisy o naruszeniach bezpieczeństwa użytkownika
│   │   ├── login-history.entity.ts          #   -> Historia logowań (IP, przeglądarka, data)
│   │   ├── login-log.entity.ts              #   -> Surowe logi z prób autoryzacji (udane/nieudane)
│   │   ├── user-email.entity.ts             #   -> Tabela pośrednicząca: relacje użytkowników z mailami
│   │   └── user.entity.ts                   #   -> Dane kont użytkowników (id, email, hash hasła)
│   │
│   ├── modules/                             # MODUŁY BIZNESOWE SYSTEMU (Podział na komponenty)
│   │   ├── auth/                            # 🔐 Moduł autoryzacji i zabezpieczeń kont
│   │   │   ├── guards/                      #
│   │   │   │   └── jwt-auth.guard.ts        #   -> Strażnik: blokuje zapytania bez ważnego tokenu JWT
│   │   │   ├── strategies/                  #
│   │   │   │   └── jwt.strategy.ts          #   -> Weryfikuje podpis i poprawność klucza tokenu JWT
│   │   │   ├── strategy/                    #
│   │   │   │   ├── jwt-auth.guard.ts        #   -> (Zdublowana struktura strażnika po refaktoryzacji)
│   │   │   │   └── jwt.strategy.ts          #   -> (Zdublowana struktura strategii po refaktoryzacji)
│   │   │   ├── auth.controller.ts           #   -> Obsługuje endpointy (POST /auth/login, POST /register)
│   │   │   ├── auth.service.ts              #   -> Logika: sprawdzanie haseł, generowanie tokenów, zapis logów
│   │   │   └── auth.module.ts               #   -> Główny plik modułu, konfiguruje parametry JWT
│   │   │
│   │   ├── emails/                          # 📧 Moduł zarządzania obserwowanymi adresami
│   │   │   ├── entities/                    #
│   │   │   │   └── monitored-email.entity.ts#   -> Szczegóły obserwowanego maila (status weryfikacji)
│   │   │   ├── email.module.ts              #   -> Moduł spinający kontroler i serwis obsługi maili
│   │   │   ├── emails.controller.ts         #   -> Endpointy do dodawania, usuwania i pobierania maili
│   │   │   └── emails.service.ts            #   -> Logika dodawania adresów do radaru użytkownika
│   │   │
│   │   ├── incidents/                       # 🚨 Moduł incydentów i statystyk bezpieczeństwa
│   │   │   ├── incidents.controller.ts      #   -> Endpointy dostarczające dane do wykresów i tabel panelu
│   │   │   ├── incidents.module.ts          #   -> Moduł integrujący system powiadomień o incydentach
│   │   │   └── incidents.service.ts         #   -> Pobiera z bazy zestawienia o skompromitowanych kontach
│   │   │
│   │   ├── notifications/                   # 📨 Moduł powiadomień użytkowników (System Mailer)
│   │   │   ├── mailer.service.ts            #   -> Bezpośrednia integracja z serwerem SMTP i wysyłka maili
│   │   │   ├── notifications.module.ts      #   -> Moduł konfigurujący system wiadomości wychodzących
│   │   │   └── notifications.processor.ts   #   -> Procesor tła (BullMQ): wysyła maile asynchronicznie z kolejki
│   │   │
│   │   └── scanner/                         # 🔍 Silnik skanujący wycieki danych (Serce OSINT)
│   │       ├── scanner.module.ts            #   -> Moduł spinający procesy skanowania baz danych
│   │       ├── scanner.processor.ts         #   -> Procesor tła: przeszukuje Elasticsearch po dodaniu maila
│   │       └── scanner.service.ts           #   -> Zarządza logiką wyszukiwania dopasowań w bazach wycieków
│   │
│   ├── app.module.ts                        # Centralny moduł aplikacji (łączy bazy danych i podmoduły)
│   └── main.ts                              # Punkt startowy aplikacji (odpala serwer i konfiguruje CORS)
│
├── docker-compose.yml                       # Konfiguracja Dockera (stawia kontenery Postgres, Redis, Elasticsearch)
├── package.json                             # Lista bibliotek (NestJS, TypeORM, Bull) oraz skrypty startowe
└── package-lock.json                        # Dokładne, zablokowane wersje zainstalowanych pakietów Node.js
```
## To Do
```text
-> Fix LoginHistory Tab
-> Unify JWT Token Authorization
-> New mail verification issues
```
## Notes to self
```text
- 16.05.2026: Fixed authorization problems, fixed mockData usage in frontend modules, fixed refresh problems
- 17.05.2026: Generated new databases, 'fixed' dark mode problems
```
