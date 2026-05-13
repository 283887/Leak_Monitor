# BACKEND + FRONTEND z Figmy

```text
src/
├── 📂 modules/
│   ├── 📂 auth/                  # MODUŁ AUTORYZACJI
│   │   ├── auth.controller.ts    # Obsługa logowania i rejestracji
│   │   ├── auth.service.ts       # Logika biznesowa (JWT, Bcrypt)
│   │   └── 📂 strategy/          # Strategie autoryzacji (Passport JWT)
│   │
│   ├── 📂 emails/                # MODUŁ MONITOROWANIA ADRESÓW
│   │   ├── emails.controller.ts  # Zarządzanie listą obserwowanych e-maili
│   │   └── emails.service.ts     # CRUD adresów i statusy weryfikacji
│   │
│   ├── 📂 scanner/               # MODUŁ SKANOWANIA (Core)
│   │   ├── scanner.service.ts    # Integracja z Elasticsearch
│   │   └── scanner.processor.ts  # Worker przetwarzający skany w tle (BullMQ)
│   │
│   └── 📂 notifications/         # MODUŁ POWIADOMIEŃ
│       ├── notifications.service.ts
│       └── mailer.service.ts     # Integracja z Amazon SES (Simple Email Service)
│
├── 📂 shared/                    # INFRASTRUKTURA I KONFIGURACJA
│   ├── 📂 database/              # Konfiguracja TypeORM (PostgreSQL)
│   ├── 📂 queue/                 # Konfiguracja kolejki zadań (Redis/BullMQ)
│   └── 📂 elastic/               # Konfiguracja klienta Elasticsearch
│
└── 📂 entities/                  # MODELE DANYCH (PostgreSQL)
    ├── user.entity.ts            # Dane użytkowników
    ├── email.entity.ts           # Monitorowane adresy
    ├── incident.entity.ts        # Historia znalezionych wycieków
    └── login-log.entity.ts       # Logi bezpieczeństwa
