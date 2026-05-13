leak-monitor-backend/
├── src/
│   ├── app.module.ts              # Główny moduł łączący wszystko
│   ├── main.ts                    # Punkt startowy aplikacji
│   │
│   ├── modules/
│   │   ├── auth/                  # MODUŁ AUTORYZACJI
│   │   │   ├── auth.controller.ts # Endpointy: login, register
│   │   │   ├── auth.service.ts    # Logika hashowania i JWT
│   │   │   └── strategy/          # Strategie Passport (np. jwt.strategy.ts)
│   │   │
│   │   ├── emails/                # MODUŁ E-MAILI (Monitorowanie)
│   │   │   ├── emails.controller.ts
│   │   │   ├── emails.service.ts
│   │   │   └── entities/          # Tabela MonitoredEmails
│   │   │
│   │   ├── scanner/               # MODUŁ SKANOWANIA
│   │   │   ├── scanner.service.ts # Logika porównywania z ElasticSearch
│   │   │   ├── scanner.processor.ts # Worker przetwarzający skany w tle
│   │   │   └── elastic.service.ts # Bezpośrednia komunikacja z Elastic
│   │   │
│   │   └── notifications/         # MODUŁ POWIADOMIEŃ
│   │       ├── notifications.service.ts
│   │       ├── mailer.service.ts  # Integracja z Amazon SES
│   │       └── templates/         # Szablony e-maili (HTML)
│   │
│   ├── shared/                    # Rzeczy wspólne
│   │   ├── database/              # Konfiguracja TypeORM (PostgreSQL)
│   │   ├── queue/                 # Konfiguracja BullMQ (Redis)
│   │   └── interfaces/            # Wspólne typy TypeScript
│   │
│   └── entities/                  # Globalne encje bazy danych
│       ├── user.entity.ts
│       ├── email.entity.ts
│       ├── incident.entity.ts     # Wyniki skanowania
│       └── login-log.entity.ts
│
├── test/                          # Testy jednostkowe i E2E
├── .env                           # Klucze API (SES, Elastic, DB)
├── docker-compose.yml             # Infrastruktura (Postgres, Elastic, Redis)
└── package.json
