import { LayoutDashboard, Mail, ShieldAlert, History, Settings, LogOut } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Moje E-maile', href: '/emails', icon: Mail },
  { name: 'Wycieki', href: '/breaches', icon: ShieldAlert },
  { name: 'Historia Logowań', href: '/history', icon: History },
  { name: 'Ustawienia', href: '/settings', icon: Settings },
];

export const Sidebar = () => {
  const location = useLocation();

  return (
    <div className="flex h-screen w-64 flex-col bg-[#0f172a] text-white border-r border-slate-800">
      <div className="flex h-20 items-center px-6">
        <span className="text-xl font-bold tracking-tight">
          LEAK<span className="text-red-500">MONITOR</span>
        </span>
      </div>
      
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.name}
              to={item.href}
              className={`group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all ${
                isActive 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <item.icon className={`mr-3 h-5 w-5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button className="flex w-full items-center px-3 py-2 text-sm font-medium text-slate-400 hover:text-red-400 transition-colors">
          <LogOut className="mr-3 h-5 w-5" />
          Wyloguj się
        </button>
      </div>
    </div>
  );
};
