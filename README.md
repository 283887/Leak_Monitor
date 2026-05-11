# Leak_Monitor

```text
leak-monitor/
├── 📁 backend/           # Serwer NestJS (API, Logika, Bazy danych)
│   ├── 📁 src/
│   │   ├── 📁 auth/      # Moduł autoryzacji i bezpieczeństwa
│   │   ├── 📁 users/     # Zarządzanie kontami użytkowników
│   │   └── 📁 leaks/     # Integracja z Elasticsearch
│   └── package.json
├── 📁 frontend/          # Aplikacja React (Interfejs użytkownika)
│   ├── 📁 src/
│   │   ├── 📁 components/# Komponenty UI
│   │   └── 📁 pages/     # Widoki (Dashboard, Login)
│   └── package.json
├── 📁 infra/             # Pliki konfiguracyjne (Docker, Nginx)
│   └── docker-compose.yml
├── 📁 scripts/           # Skrypty pomocnicze i automatyzacja
├── .env.example          # Szablon zmiennych środowiskowych
├── .gitignore            # Pliki ignorowane przez Git
└── README.md             # Dokumentacja projektu
