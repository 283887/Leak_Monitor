export interface Breach {
  id: string;
  service: string;
  breachDate: string;
  discoveryDate: string;
  affectedData: string[];
  source: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  description: string;
}

export interface MonitoredEmail {
  id: string;
  email: string;
  verified: boolean;
  addedDate: string;
  breachCount: number;
}

export interface LoginHistory {
  id: string;
  timestamp: string;
  ipAddress: string;
  location: string;
  device: string;
  success: boolean;
}

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
}

export const mockBreaches: Breach[] = [
  {
    id: '1',
    service: 'Adobe',
    breachDate: '2023-10-15',
    discoveryDate: '2023-10-20',
    affectedData: ['Email', 'Password', 'Username'],
    source: 'CERT/CSIRT Report',
    severity: 'critical',
    description: 'Massive data breach affecting 153 million user accounts. Encrypted passwords and email addresses were compromised.'
  },
  {
    id: '2',
    service: 'LinkedIn',
    breachDate: '2024-01-08',
    discoveryDate: '2024-01-15',
    affectedData: ['Email', 'Full Name', 'Job Title', 'Location'],
    source: 'OSINT Database',
    severity: 'high',
    description: 'Scraping attack exposing public profile information of over 500 million users.'
  },
  {
    id: '3',
    service: 'Dropbox',
    breachDate: '2023-08-22',
    discoveryDate: '2023-09-01',
    affectedData: ['Email', 'Password Hash'],
    source: 'Public Leak Database',
    severity: 'high',
    description: 'Unauthorized access to user credentials through third-party integration vulnerability.'
  },
  {
    id: '4',
    service: 'Canva',
    breachDate: '2024-02-14',
    discoveryDate: '2024-02-20',
    affectedData: ['Email', 'Username', 'Location'],
    source: 'Security Researcher',
    severity: 'medium',
    description: 'Data exposure through misconfigured API endpoint affecting 4 million accounts.'
  }
];

export const mockEmails: MonitoredEmail[] = [
  {
    id: '1',
    email: 'user@example.com',
    verified: true,
    addedDate: '2024-01-15',
    breachCount: 3
  },
  {
    id: '2',
    email: 'work@company.com',
    verified: true,
    addedDate: '2024-02-20',
    breachCount: 1
  },
  {
    id: '3',
    email: 'personal@gmail.com',
    verified: false,
    addedDate: '2024-04-10',
    breachCount: 0
  }
];

export const mockLoginHistory: LoginHistory[] = [
  {
    id: '1',
    timestamp: '2024-04-13 14:30:22',
    ipAddress: '192.168.1.105',
    location: 'Warsaw, Poland',
    device: 'Chrome on Windows',
    success: true
  },
  {
    id: '2',
    timestamp: '2024-04-12 09:15:44',
    ipAddress: '192.168.1.105',
    location: 'Warsaw, Poland',
    device: 'Safari on iPhone',
    success: true
  },
  {
    id: '3',
    timestamp: '2024-04-11 18:22:11',
    ipAddress: '203.45.67.89',
    location: 'Unknown Location',
    device: 'Firefox on Linux',
    success: false
  },
  {
    id: '4',
    timestamp: '2024-04-10 22:45:33',
    ipAddress: '192.168.1.105',
    location: 'Warsaw, Poland',
    device: 'Chrome on Windows',
    success: true
  }
];

export const mockRecommendations: Recommendation[] = [
  {
    id: '1',
    title: 'Change Adobe Password Immediately',
    description: 'Your Adobe account was compromised in a critical breach. Change your password and enable 2FA.',
    priority: 'high',
    completed: false
  },
  {
    id: '2',
    title: 'Review LinkedIn Security Settings',
    description: 'Your LinkedIn profile data was exposed. Review privacy settings and connected applications.',
    priority: 'high',
    completed: false
  },
  {
    id: '3',
    title: 'Enable Two-Factor Authentication',
    description: 'Add an extra layer of security to all compromised accounts by enabling 2FA.',
    priority: 'high',
    completed: false
  },
  {
    id: '4',
    title: 'Update Dropbox Password',
    description: 'Change your Dropbox password and review file sharing permissions.',
    priority: 'medium',
    completed: true
  },
  {
    id: '5',
    title: 'Verify Email user@example.com',
    description: 'Complete email verification to enable monitoring and breach notifications.',
    priority: 'medium',
    completed: true
  }
];

export const mockStats = {
  totalEmails: 3,
  verifiedEmails: 2,
  totalBreaches: 4,
  criticalBreaches: 1,
  lastScan: '2024-04-13 12:00:00'
};
