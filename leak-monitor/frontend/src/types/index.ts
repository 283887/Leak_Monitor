export interface User {
  id: string;
  email: string;
}

export interface MonitoredEmail {
  id: string;
  address: string;
  isVerified: boolean;
  createdAt: string;
}

export interface Breach {
  id: string;
  name: string; // np. "LinkedIn"
  domain: string;
  breachDate: string;
  description: string;
  dataClasses: string[]; // np. ["Passwords", "Emails"]
  isCritical: boolean;
}
