import { useState } from 'react';
import { Button } from '../components/Button';
import { Mail, Plus, Trash2 } from 'lucide-react';

export const MyEmails = () => {
  const [emails] = useState([
    { id: 1, address: 'jan.kowalski@wp.pl', verified: true },
    { id: 2, address: 'j.kowalski.priv@gmail.com', verified: false },
  ]);

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Moje E-maile</h1>
          <p className="text-slate-400">Zarządzaj adresami, które system ma monitorować.</p>
        </div>
        <Button>
          <Plus size={18} className="mr-2" /> Dodaj nowy e-mail
        </Button>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-800/50 border-b border-slate-800">
            <tr>
              <th className="px-6 py-4 text-sm font-semibold text-slate-300">Adres E-mail</th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-300">Status</th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-300">Akcje</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {emails.map((email) => (
              <tr key={email.id} className="hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4 flex items-center text-white">
                  <Mail size={16} className="mr-3 text-slate-500" />
                  {email.address}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    email.verified ? 'bg-green-500/10 text-green-500' : 'bg-yellow-500/10 text-yellow-500'
                  }`}>
                    {email.verified ? 'Zweryfikowany' : 'Oczekuje na weryfikację'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button className="text-slate-500 hover:text-red-500 transition-colors">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
