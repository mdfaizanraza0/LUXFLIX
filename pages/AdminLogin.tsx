
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../store';
import { ShieldCheck, Lock, Mail } from 'lucide-react';

const AdminLogin: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { setIsAdmin } = useApp();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === 'mdfaizanraza859@gmail.com' && password === 'mdfaizanraza@2026') {
      setIsAdmin(true);
      localStorage.setItem('luxflix_admin_session', 'true');
      navigate('/admin');
    } else {
      setError('Invalid admin credentials.');
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center p-4 bg-red-600/10 rounded-full mb-4">
            <ShieldCheck size={48} className="text-red-600" />
          </div>
          <h1 className="text-4xl font-netflix mb-2">LUXFLIX ADMIN</h1>
          <p className="text-gray-500 font-medium">Control Center Authentication</p>
        </div>

        <form onSubmit={handleLogin} className="bg-white/5 p-8 rounded-2xl border border-white/10 shadow-2xl">
          {error && (
            <div className="bg-red-600/10 border border-red-600/20 text-red-500 p-4 rounded-lg mb-6 text-sm font-bold">
              {error}
            </div>
          )}
          
          <div className="space-y-6">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
              <input 
                type="email" 
                placeholder="Admin Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className="w-full bg-black/40 border border-white/10 p-4 pl-12 rounded-lg focus:outline-none focus:border-red-600 transition-colors"
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
              <input 
                type="password" 
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                className="w-full bg-black/40 border border-white/10 p-4 pl-12 rounded-lg focus:outline-none focus:border-red-600 transition-colors"
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-lg transition-all shadow-lg shadow-red-600/20"
            >
              ACCESS PANEL
            </button>
          </div>
        </form>
        
        <button 
          onClick={() => navigate('/')}
          className="mt-8 w-full text-center text-gray-500 hover:text-white transition-colors text-sm font-medium"
        >
          Return to Website
        </button>
      </div>
    </div>
  );
};

export default AdminLogin;
