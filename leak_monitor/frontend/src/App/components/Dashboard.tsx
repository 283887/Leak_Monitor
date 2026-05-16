import { useState } from 'react';
import { Button } from './ui/button';
import {
  ShieldAlert,
  LogOut,
  LayoutDashboard,
  Mail,
  Database,
  History,
  Settings as SettingsIcon,
  Moon,
  Sun
} from 'lucide-react';
import { OverviewTab } from './tabs/OverviewTab';
import { EmailsTab } from './tabs/EmailsTab';
import { BreachesTab } from './tabs/BreachesTab';
import { LoginHistoryTab } from './tabs/LoginHistoryTab';
import { SettingsTab } from './tabs/SettingsTab';
import { cn } from './ui/utils';

interface DashboardProps {
  user: any; // Tymczasowo any, aby obsłużyć błędną strukturę z backendu
  onLogout: () => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export function Dashboard({ user, onLogout, isDarkMode, toggleTheme }: DashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');

  const navigation = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'emails', label: 'Emails', icon: Mail },
    { id: 'breaches', label: 'Breaches', icon: Database },
    { id: 'history', label: 'Login History', icon: History },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ];

  // GWARANCJA BEZPIECZEŃSTWA: Wyciągamy string z zagnieżdżonego obiektu, jeśli zaszła taka potrzeba
  let displayEmail = 'Unknown User';
  if (user) {
    if (typeof user.email === 'object' && user.email !== null) {
      displayEmail = user.email.email || 'No Email';
    } else if (typeof user.email === 'string') {
      displayEmail = user.email;
    } else if (user.user && typeof user.user.email === 'string') {
      displayEmail = user.user.email;
    }
  }

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950">
      {/* Left Sidebar */}
      <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col">
        {/* Logo/Header */}
        <div className="p-6 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <ShieldAlert className="w-8 h-8 text-red-600 dark:text-red-500" />
            <div>
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">Leak Monitor</h1>
              {/* Tutaj był crash - teraz zmienna displayEmail to zawsze czysty string */}
              <p className="text-xs text-slate-600 dark:text-slate-400 truncate max-w-[150px]">
                {displayEmail}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                )}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
          <Button
            variant="outline"
            onClick={toggleTheme}
            className="w-full justify-start"
          >
            {isDarkMode ? (
              <>
                <Sun className="w-4 h-4 mr-2" />
                Light Mode
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 mr-2" />
                Dark Mode
              </>
            )}
          </Button>
          <Button
            variant="outline"
            onClick={onLogout}
            className="w-full justify-start"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {activeTab === 'overview' && <OverviewTab userEmail={displayEmail} />}
          {activeTab === 'emails' && <EmailsTab />}
          {activeTab === 'breaches' && <BreachesTab />}
          {activeTab === 'history' && <LoginHistoryTab />}
          {activeTab === 'settings' && <SettingsTab user={user} />}
        </div>
      </main>
    </div>
  );
}
