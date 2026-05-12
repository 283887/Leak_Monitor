import { Link, Outlet, useLocation } from 'react-router';
import { Shield, Mail, History, AlertTriangle, Settings, LogOut } from 'lucide-react';

export function Layout() {
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', href: '/', icon: Shield },
    { name: 'My Emails', href: '/emails', icon: Mail },
    { name: 'Breaches', href: '/breaches', icon: AlertTriangle },
    { name: 'Login History', href: '/history', icon: History },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-screen w-64 border-r border-white/10 bg-black/40 backdrop-blur-xl">
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="border-b border-white/10 p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-red-500 to-orange-600">
                <Shield className="h-6 w-6" />
              </div>
              <div>
                <h1 className="font-['Syne'] text-xl font-bold tracking-tight">Leak Monitor</h1>
                <p className="font-['JetBrains_Mono'] text-xs text-white/50">Security Suite</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 p-4">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
                    active
                      ? 'bg-gradient-to-r from-red-500/20 to-orange-600/20 text-white shadow-lg shadow-red-500/10'
                      : 'text-white/60 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-['DM_Sans']">{item.name}</span>
                  {active && (
                    <div className="ml-auto h-1.5 w-1.5 rounded-full bg-gradient-to-r from-red-500 to-orange-600" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* User Section */}
          <div className="border-t border-white/10 p-4">
            <div className="flex items-center gap-3 rounded-lg bg-white/5 p-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-pink-600 font-['Syne'] text-sm font-bold">
                JD
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-['DM_Sans'] text-sm font-medium truncate">john.doe@email.com</p>
                <p className="font-['JetBrains_Mono'] text-xs text-white/50">Premium Plan</p>
              </div>
              <button className="text-white/50 hover:text-white transition-colors">
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 min-h-screen">
        <Outlet />
      </main>
    </div>
  );
}
