import { StatCard } from '../components/StatCard';
import { Shield, AlertTriangle, Mail, CheckCircle } from 'lucide-react';

export const Dashboard = () => {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Witaj ponownie!</h1>
        <p className="text-slate-400">Oto podsumowanie bezpieczeństwa Twoich kont.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Monitorowane e-maile" 
          value="3" 
          icon={Mail} 
          color="blue" 
        />
        <StatCard 
          title="Wykryte wycieki" 
          value="12" 
          icon={AlertTriangle} 
          color="red" 
        />
        <StatCard 
          title="Zweryfikowane adresy" 
          value="2" 
          icon={CheckCircle} 
          color="green" 
        />
        <StatCard 
          title="Poziom zagrożenia" 
          value="Wysoki" 
          icon={Shield} 
          color="yellow" 
        />
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Ostatnie alerty</h2>
          <div className="space-y-4">
            {/* Przykładowy alert */}
            <div className="flex items-center p-3 bg-red-900/10 border border-red-500/20 rounded-lg">
              <div className="mr-4 text-red-500"><AlertTriangle size={20} /></div>
              <div>
                <p className="text-sm font-medium text-white">Wyciek danych: LinkedIn (2023)</p>
                <p className="text-xs text-slate-400">Powiązany e-mail: jan.kowalski@wp.pl</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
