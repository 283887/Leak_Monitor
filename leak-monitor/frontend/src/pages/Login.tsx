import { Button } from '../components/Button';

export const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#020617] px-4">
      <div className="max-w-md w-full space-y-8 bg-slate-900 p-8 rounded-2xl border border-slate-800 shadow-2xl">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-white">Zaloguj się</h2>
          <p className="mt-2 text-sm text-slate-400">Witaj w Leak Monitor</p>
        </div>
        <form className="mt-8 space-y-6">
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-300 block">E-mail</label>
              <input 
                type="email" 
                className="w-full mt-1 px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="twoj@email.pl"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-300 block">Hasło</label>
              <input 
                type="password" 
                className="w-full mt-1 px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="••••••••"
              />
            </div>
          </div>
          <Button className="w-full py-3">Zaloguj się</Button>
          <p className="text-center text-sm text-slate-500">
            Nie masz konta? <a href="#" className="text-blue-500 hover:underline">Zarejestruj się</a>
          </p>
        </form>
      </div>
    </div>
  );
};
