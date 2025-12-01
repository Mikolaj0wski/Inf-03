import React, { useState } from 'react';
import { Lock, User, ArrowRight } from 'lucide-react';
import { AUTHORIZED_USERS } from '../constants';

interface LoginScreenProps {
  onLogin: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = AUTHORIZED_USERS.find(
      (u) => u.u === username && u.p === password
    );

    if (user) {
      localStorage.setItem('inf03_auth', 'true');
      onLogin();
    } else {
      setError('Błędny login lub hasło');
      setTimeout(() => setError(''), 3000);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-900 p-4 font-sans text-slate-100">
      <div className="w-full max-w-md bg-slate-800 rounded-3xl shadow-2xl p-8 border border-slate-700 animate-in fade-in zoom-in duration-500">
        
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl mx-auto flex items-center justify-center mb-4 shadow-lg shadow-blue-500/20">
            <Lock className="text-white w-8 h-8" />
          </div>
          <h1 className="text-2xl font-black text-white">Mistrz INF.03</h1>
          <p className="text-gray-400 mt-2">Zaloguj się, aby rozpocząć naukę</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-300 ml-1">Login</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-slate-700 bg-slate-900 text-white placeholder-gray-500 outline-none focus:border-blue-500 transition-all font-bold"
                placeholder="Wpisz login..."
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-300 ml-1">Hasło</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-slate-700 bg-slate-900 text-white placeholder-gray-500 outline-none focus:border-blue-500 transition-all font-bold"
                placeholder="Wpisz hasło..."
              />
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-900/30 text-red-300 text-sm font-bold rounded-xl text-center border border-red-900/50 animate-shake">
              {error}
            </div>
          )}

          <button 
            type="submit"
            className="w-full py-4 mt-4 bg-blue-600 hover:bg-blue-500 text-white font-black text-lg rounded-xl shadow-lg shadow-blue-600/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            <span>ZALOGUJ SIĘ</span>
            <ArrowRight size={20} />
          </button>
        </form>

        <div className="mt-8 text-center text-xs text-gray-600">
          Wersja Egzaminacyjna v1.3 • Dostęp Autoryzowany
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;