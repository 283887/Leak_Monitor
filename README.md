# Leak_Monitor

## 🛠️ Technologie
Projekt wykorzystuje nowoczesny stos technologiczny zapewniający skalowalność i bezpieczeństwo:

- **Frontend:** React, TypeScript, TailwindCSS, Vite
- **Backend:** Node.js, NestJS
- **Bazy danych:**
  - **PostgreSQL:** Dane użytkowników i relacje (zarządzanie kontami).
  - **Elasticsearch:** Przechowywanie i błyskawiczne przeszukiwanie ogromnych zbiorów wycieków (500GB - 2TB).
- **Infrastruktura i inne:**
  - **Redis + BullMQ:** Asynchroniczne kolejkownie zadań (wysyłka powiadomień).
  - **Amazon SES:** System powiadomień e-mail.
  - **Docker:** Konteneryzacja środowiska bazodanowego.

---

## 📂 Struktura Projektu - nieaktualne ;(

```text
leak-monitor/
├── 📁 backend/           # Serwer NestJS (API, Logika, Bazy danych)
│   ├── 📁 src/
│   │   ├── 📁 auth/      # Logowanie, JWT, Hashowanie haseł
│   │   ├── 📁 users/     # Tabela 'users' i 'monitored_emails'
│   │   ├── 📁 leaks/     # Integracja z Elasticsearch (skanowanie)
│   │   ├── 📁 notifications/ # BullMQ + Amazon SES (powiadomienia)
│   │   ├── 📁 common/    # Filtry, interceptory, dekoratory
│   │   ├── 📁 config/    # Konfiguracja AWS, bazy danych, redis
│   │   └── main.ts       # Punkt wejścia aplikacji
│   ├── 📁 test/          # Testy jednostkowe i E2E
│   └── package.json
├── 📁 frontend/          # Aplikacja React (Interfejs użytkownika)
│   ├── 📁 src/
│   │   ├── 📁 api/       # Konfiguracja Axios (połączenie z API)
│   │   ├── 📁 components/# Reużywalne komponenty UI
│   │   ├── 📁 hooks/     # Customowe React Hooks
│   │   ├── 📁 pages/     # Widoki: Dashboard, Login, ReportView
│   │   ├── 📁 store/     # Zarządzanie stanem aplikacji
│   │   ├── 📁 types/     # Interfejsy TypeScript
│   │   └── App.tsx       # Główny routing i layout
│   └── package.json
├── 📁 infra/             # Konfiguracja serwerowa i Docker
│   └── docker-compose.yml
├── 📁 scripts/           # Skrypty pomocnicze (np. seed-elastic.sh)
├── .env                  # Zmienne środowiskowe (nie udostępniać publicznie!)
├── .gitignore            # Pliki ignorowane przez Git
└── README.md             # Dokumentacja projektu
