# Leak_Monitor

leak-monitor/
├── docker-compose.yml         # Definicja kontenerów (Postgres, ES, Redis)
├── .env                       # Globalne zmienne środowiskowe
├── .gitignore                 # Wykluczenia dla Gita
├── README.md                  # Dokumentacja techniczna startu
├── scripts/                   # Skrypty pomocnicze (np. backup bazy, import danych)
│   └── seed-elastic.sh        # Skrypt do zasilania Elasticsearch
├── backend/                   # Kod źródłowy NestJS (Twoja logika)
├── frontend/                  # Kod źródłowy React (Twoje UI)
└── infra/                     # Konfiguracja serwerowa (np. Nginx, logi)



backend/
├── src/
│   ├── auth/                  # Logowanie, JWT, Hashowanie haseł
│   ├── users/                 # Zarządzanie tabelą 'users' i 'monitored_emails'
│   ├── leaks/                 # Integracja z Elasticsearch (skanowanie)
│   ├── notifications/         # BullMQ + Amazon SES (wysyłka maili)
│   ├── common/                # Shared: filtry, interceptory, dekoratory
│   ├── config/                # Konfiguracja AWS, bazy danych, redis
│   └── main.ts                # Punkt wejścia aplikacji
├── test/                      # Testy jednostkowe i E2E
├── .env.example               # Szablon zmiennych dla backendu
└── package.json



frontend/
├── src/
│   ├── api/                   # Konfiguracja Axios (połączenie z backendem)
│   ├── components/            # Komponenty UI (Atomy/Molekuły)
│   ├── hooks/                 # Własne React Hooks (np. useAuth)
│   ├── pages/                 # Widoki: Dashboard, Login, ReportView
│   ├── store/                 # Zarządzanie stanem (np. Zustand lub Redux)
│   ├── types/                 # Interfejsy TS pasujące do Twoich encji
│   └── App.tsx                # Routing i główny layout
├── public/                    # Statyczne zasoby (ikony, logo)
├── tailwind.config.js         # Konfiguracja stylów
└── package.json
