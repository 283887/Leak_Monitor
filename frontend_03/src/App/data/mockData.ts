export interface Breach {
  id: string;
  name: string;
  source: string;
  breach_date: string;
  discovered_date: string;
  description: string;
  severity: number;
  data_types_exposed: string[];
}

export interface UserEmail {
  id: string;
  email: string;
  is_verified: boolean;
  created_at: string;
  breaches: string[];
}

export interface LoginHistory {
  id: string;
  ip_address: string;
  user_agent: string;
  login_time: string;
  success: boolean;
}

export interface IncidentReport {
  id: string;
  title: string;
  description: string;
  status: 'otwarty' | 'w trakcie' | 'rozwiązany';
  created_at: string;
  resolved_at: string | null;
}

export const mockBreaches: Breach[] = [
  {
    id: '1',
    name: 'Adobe 2013',
    source: 'OSINT',
    breach_date: '2013-10-04',
    discovered_date: '2013-10-29',
    description: 'Wyciek danych 153 milionów użytkowników Adobe, obejmujący adresy e-mail, hasła i pytania bezpieczeństwa.',
    severity: 9,
    data_types_exposed: ['E-mail', 'Hasło', 'Pytania bezpieczeństwa']
  },
  {
    id: '2',
    name: 'LinkedIn 2012',
    source: 'CERT',
    breach_date: '2012-05-05',
    discovered_date: '2012-06-06',
    description: 'Naruszenie bezpieczeństwa LinkedIn ujawniło 165 milionów kont użytkowników, w tym hasła w formie hashowanej.',
    severity: 8,
    data_types_exposed: ['E-mail', 'Hasło']
  },
  {
    id: '3',
    name: 'Dropbox 2012',
    source: 'Publiczne źródło',
    breach_date: '2012-07-01',
    discovered_date: '2016-08-31',
    description: 'Wyciek 68 milionów adresów e-mail i haseł użytkowników Dropbox.',
    severity: 7,
    data_types_exposed: ['E-mail', 'Hasło']
  },
  {
    id: '4',
    name: 'Yahoo 2013-2014',
    source: 'CSIRT',
    breach_date: '2013-08-01',
    discovered_date: '2016-09-22',
    description: 'Największy znany wyciek danych - dotknął wszystkie 3 miliardy kont Yahoo. Ujawniono imiona, adresy e-mail, numery telefonów, daty urodzenia i hasła.',
    severity: 10,
    data_types_exposed: ['E-mail', 'Hasło', 'Imię i nazwisko', 'Numer telefonu', 'Data urodzenia']
  },
  {
    id: '5',
    name: 'MySpace 2013',
    source: 'OSINT',
    breach_date: '2013-06-11',
    discovered_date: '2016-05-31',
    description: 'Wyciek 360 milionów kont MySpace, obejmujący adresy e-mail i hasła.',
    severity: 7,
    data_types_exposed: ['E-mail', 'Hasło', 'Nazwa użytkownika']
  },
  {
    id: '6',
    name: 'Marriott 2018',
    source: 'Zewnętrzny feed',
    breach_date: '2018-09-10',
    discovered_date: '2018-11-19',
    description: 'Naruszenie bazy danych rezerwacji Starwood ujawniło dane 500 milionów gości hotelowych.',
    severity: 8,
    data_types_exposed: ['E-mail', 'Imię i nazwisko', 'Adres', 'Numer telefonu', 'Numer paszportu', 'Dane karty kredytowej']
  }
];

export const mockUserEmails: UserEmail[] = [
  {
    id: '1',
    email: 'user@example.com',
    is_verified: true,
    created_at: '2024-01-15T10:00:00Z',
    breaches: ['1', '2']
  },
  {
    id: '2',
    email: 'personal@gmail.com',
    is_verified: true,
    created_at: '2024-02-20T14:30:00Z',
    breaches: ['3']
  },
  {
    id: '3',
    email: 'work@company.com',
    is_verified: false,
    created_at: '2024-05-01T09:15:00Z',
    breaches: []
  }
];

export const mockLoginHistory: LoginHistory[] = [
  {
    id: '1',
    ip_address: '192.168.1.100',
    user_agent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/122.0.0.0',
    login_time: '2026-05-10T08:30:00Z',
    success: true
  },
  {
    id: '2',
    ip_address: '192.168.1.100',
    user_agent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/122.0.0.0',
    login_time: '2026-05-09T18:45:00Z',
    success: true
  },
  {
    id: '3',
    ip_address: '203.0.113.42',
    user_agent: 'Mozilla/5.0 (X11; Linux x86_64) Firefox/123.0',
    login_time: '2026-05-09T14:20:00Z',
    success: false
  },
  {
    id: '4',
    ip_address: '192.168.1.100',
    user_agent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/122.0.0.0',
    login_time: '2026-05-08T09:00:00Z',
    success: true
  },
  {
    id: '5',
    ip_address: '198.51.100.15',
    user_agent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Safari/605.1',
    login_time: '2026-05-07T20:30:00Z',
    success: true
  }
];

export const mockIncidents: IncidentReport[] = [
  {
    id: '1',
    title: 'Podejrzana aktywność logowania',
    description: 'Wykryto próbę logowania z nieznanego IP z Rosji',
    status: 'rozwiązany',
    created_at: '2026-05-05T10:00:00Z',
    resolved_at: '2026-05-05T15:30:00Z'
  },
  {
    id: '2',
    title: 'Nowy wyciek danych znaleziony',
    description: 'Znaleziono mój e-mail w nowym wycieku LinkedIn',
    status: 'w trakcie',
    created_at: '2026-05-08T14:20:00Z',
    resolved_at: null
  }
];
